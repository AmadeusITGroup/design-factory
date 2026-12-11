/**
 * Runs e2e snapshot generation inside a Podman container that matches the CI
 * Linux environment, so locally-generated snapshots are identical to CI ones.
 * The React suite only verifies Angular's existing references.
 *
 * Bypasses wireit for the Angular build step: wireit has no input/output
 * tracking for `ng build`, so it re-runs the build on every invocation. This
 * script computes a git-based hash of all source paths that feed into the
 * Angular e2e-app build and skips `ng build` when nothing has changed.
 *
 * When the build IS skipped the container goes straight to:
 *   start server → run playwright → done
 *
 * Persistent Podman volumes:
 *   df-snapshots-nm              – node_modules (skip npm ci when lockfile unchanged)
 *   df-snapshots-cache           – npm download cache (~/.npm)
 *   df-snapshots-angular-cache   – Angular esbuild cache (.angular/cache)
 *
 * Usage:
 *   node scripts/generate-snapshots.js components
 *   node scripts/generate-snapshots.js react
 *   node scripts/generate-snapshots.js portal
 *   node scripts/generate-snapshots.js components specs/alert
 *   node scripts/generate-snapshots.js components --grep "some test"
 *
 * Flags:
 *   --fresh   Force npm ci + ng build even if caches are valid
 *   --clean   Remove all persistent volumes and exit
 */

import { execFileSync, execSync } from 'child_process';
import { readFileSync, writeFileSync, unlinkSync } from 'fs';
import { createHash } from 'crypto';
import { fileURLToPath } from 'url';
import { join, dirname } from 'path';
import { homedir, tmpdir } from 'os';

/* ------------------------------------------------------------------ */
/*  Argument parsing                                                   */
/* ------------------------------------------------------------------ */

const args = process.argv.slice(2);
const forceFresh = args.includes('--fresh');
const cleanOnly = args.includes('--clean');
const filteredArgs = args.filter((a) => a !== '--fresh' && a !== '--clean');

const suite = filteredArgs[0];
if (!cleanOnly && !['components', 'react', 'portal'].includes(suite)) {
  console.error('Usage: generate-snapshots.js <components|react|portal> [--fresh] [<playwright args>]');
  console.error('       generate-snapshots.js --clean');
  process.exit(1);
}

const extraArgs = filteredArgs.slice(1).join(' ');

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const NM_VOLUME = 'df-snapshots-nm';
const NPM_CACHE_VOLUME = 'df-snapshots-cache';
const NG_CACHE_VOLUME = 'df-snapshots-angular-cache';
const HASH_FILE = '.df-snapshots-lockhash';
const BUILD_HASH_FILE = '.df-snapshots-buildhash';

// All source paths that feed into the Angular e2e-app build (via tsconfig paths).
const BUILD_SOURCE_PATHS = [
  'projects/angular/',
  'projects/components/core/src/',
  'projects/components/styles/',
  'projects/components/icons/',
  'projects/design-factory/src/',
  'projects/portal/demos/src/',
  'projects/portal/portal-app/assets/img/components/',
  'projects/tokens/',
  'angular.json',
  'tsconfig.json',
  'package.json'
];

function formatDuration(ms) {
  const totalS = Math.round(ms / 1000);
  const h = Math.floor(totalS / 3600);
  const m = Math.floor((totalS % 3600) / 60);
  const s = totalS % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

function sh(cmd, opts = {}) {
  return execSync(cmd, { stdio: 'pipe', ...opts })
    .toString()
    .trim();
}

/* ------------------------------------------------------------------ */
/*  --clean: remove volumes and exit                                   */
/* ------------------------------------------------------------------ */

if (cleanOnly) {
  for (const vol of [NM_VOLUME, NPM_CACHE_VOLUME, NG_CACHE_VOLUME]) {
    try {
      sh(`podman volume rm ${vol}`);
      console.log(`Removed volume: ${vol}`);
    } catch {
      console.log(`Volume not found: ${vol}`);
    }
  }
  process.exit(0);
}

/* ------------------------------------------------------------------ */
/*  Resolve Playwright image                                           */
/* ------------------------------------------------------------------ */

const packageJsonPath = join(dirname(fileURLToPath(import.meta.url)), '../package.json');
const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'));
const playwrightVersion =
  packageJson.devDependencies?.['@playwright/test'] ?? packageJson.dependencies?.['@playwright/test'];

if (!playwrightVersion) {
  console.error('Could not find @playwright/test in package.json');
  process.exit(1);
}

const version = playwrightVersion.replace(/^[^0-9]*/, '');
const image = `mcr.microsoft.com/playwright:v${version}-noble`;
const npmScript = {
  components: 'e2e:components',
  react: 'e2e:components:react',
  portal: 'e2e:portal'
}[suite];

console.log(`Using Playwright image: ${image}`);
console.log(`Suite: ${suite}\n`);

const t = { start: Date.now() };

/* ------------------------------------------------------------------ */
/*  Start Podman machine                                               */
/* ------------------------------------------------------------------ */

let machineName;
try {
  const machineList = JSON.parse(sh('podman machine list --format json'));
  if (!machineList?.length) {
    console.error(
      '\nNo Podman machines found. Run the following first:\n\n  podman machine init\n  podman machine start\n'
    );
    process.exit(1);
  }
  const defaultMachine = machineList.find((m) => m.Default) ?? machineList[0];
  machineName = defaultMachine.Name;
} catch (e) {
  console.error(`\nFailed to list Podman machines: ${e.message}`);
  process.exit(1);
}

console.log(`Starting Podman machine "${machineName}"...`);
try {
  execSync(`podman machine start ${machineName}`, { stdio: 'pipe' });
} catch (e) {
  const stderr = e.stderr?.toString() ?? e.message ?? '';
  if (/does not exist/i.test(stderr) || /VM does not exist/i.test(stderr)) {
    console.error(
      '\nPodman machine is not initialized. Run the following first:\n\n  podman machine init\n  podman machine start\n'
    );
    process.exit(1);
  }
}
t.setupEnd = Date.now();
console.log('');

/* ------------------------------------------------------------------ */
/*  Prepare .npmrc (auth-only)                                         */
/* ------------------------------------------------------------------ */

let tempNpmrcPath;
try {
  const localNpmrc = readFileSync(join(homedir(), '.npmrc'), 'utf-8');
  const authLines = localNpmrc.split('\n').filter((l) => l.match(/^\s*\/\/.*_auth/));
  if (authLines.length > 0) {
    tempNpmrcPath = join(tmpdir(), `.npmrc-snapshots-${Date.now()}`);
    writeFileSync(tempNpmrcPath, authLines.join('\n') + '\n', { mode: 0o600 });
  }
} catch {}

/* ------------------------------------------------------------------ */
/*  Compute source hashes (on host, using git — fast)                  */
/* ------------------------------------------------------------------ */

const cwd = process.cwd().replace(/\\/g, '/');
const lockfilePath = join(cwd, 'package-lock.json');
const lockHash = createHash('sha256').update(readFileSync(lockfilePath)).digest('hex');

let buildHash = 'forced';
if (!forceFresh) {
  // Hash = commit SHA + uncommitted diff of all build-relevant paths.
  // This captures both committed state and local edits.
  const commitSha = sh('git rev-parse HEAD');
  const diff = sh(`git diff -- ${BUILD_SOURCE_PATHS.join(' ')}`);
  buildHash = createHash('sha256')
    .update(commitSha + '\n' + diff)
    .digest('hex');
}

/* ------------------------------------------------------------------ */
/*  Check npm ci / build cache freshness                               */
/* ------------------------------------------------------------------ */

let needsInstall = forceFresh;
if (!needsInstall) {
  try {
    const storedHash = sh(
      `podman run --rm -v ${NM_VOLUME}:/work/node_modules ${image} cat /work/node_modules/${HASH_FILE}`
    );
    needsInstall = storedHash !== lockHash;
    if (!needsInstall) {
      console.log(`package-lock.json unchanged (${lockHash.slice(0, 12)}...) - skipping npm ci`);
    } else {
      console.log(`package-lock.json changed - will run npm ci`);
    }
  } catch {
    needsInstall = true;
    console.log('No cached node_modules found - will run npm ci');
  }
}

// Build freshness: check the hash file stored inside dist/
const buildHashPath = join(cwd, 'projects/angular/e2e-app/dist', BUILD_HASH_FILE);
let needsBuild = suite !== 'react' && forceFresh;
if (suite !== 'react' && !needsBuild) {
  // If npm ci ran, the node_modules changed so we must rebuild
  if (needsInstall) {
    needsBuild = true;
    console.log('Dependencies changing - will rebuild');
  } else {
    try {
      const storedBuildHash = readFileSync(buildHashPath, 'utf-8').trim();
      needsBuild = storedBuildHash !== buildHash;
      if (!needsBuild) {
        console.log(`Source unchanged (${buildHash.slice(0, 12)}...) - skipping ng build`);
      } else {
        console.log(`Source changed - will run ng build`);
      }
    } catch {
      needsBuild = true;
      console.log('No build hash found - will run ng build');
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Build container flags                                              */
/* ------------------------------------------------------------------ */

const npmrcMount = tempNpmrcPath ? `-v "${tempNpmrcPath.replace(/\\/g, '/')}":/root/.npmrc:ro` : '';
// Allow the caller's standard npm registry overrides to reach the container.
const npmEnvironment = ['npm_config_registry', 'npm_config_replace_registry_host'].filter((name) => process.env[name]);

// Keep flags and image separate so extra volume mounts can be inserted
// before the image name (podman treats everything after the image as the command).
const podmanFlags = [
  `-v "${cwd}":/work`,
  `-v ${NM_VOLUME}:/work/node_modules`,
  `-v ${NPM_CACHE_VOLUME}:/root/.npm`,
  `-v ${NG_CACHE_VOLUME}:/work/.angular/cache`,
  npmrcMount,
  ...npmEnvironment.map((name) => `-e ${name}`),
  `-w /work`,
  `-e CI=1`
]
  .filter(Boolean)
  .join(' ');
const baseFlags = `${podmanFlags} ${image}`;

/* ------------------------------------------------------------------ */
/*  Run                                                                */
/* ------------------------------------------------------------------ */

let failed = false;
try {
  /* ---- npm ci ---------------------------------------------------- */
  t.depsStart = Date.now();
  if (needsInstall) {
    console.log('\nInstalling dependencies...');
    const installCmd = `npm ci && echo '${lockHash}' > node_modules/${HASH_FILE}`;
    const depsCmd = `podman run --rm ${baseFlags} sh -c "${installCmd}"`;
    console.log(`Running: ${depsCmd}\n`);
    execSync(depsCmd, { stdio: 'inherit' });
  }
  t.depsEnd = Date.now();

  /* ---- build ----------------------------------------------------- */
  t.buildStart = Date.now();
  if (needsBuild) {
    console.log('\nBuilding Angular e2e-app...');
    // Replicate the wireit chain: generate routes → ng build
    const buildCmd = [
      'cd projects/angular/e2e-app',
      'node scripts/generate-routes.ts',
      'cd /work',
      'npx ng build angular-e2e-app'
    ].join(' && ');
    const fullBuildCmd = `podman run --rm ${baseFlags} sh -c "${buildCmd}"`;
    console.log(`Running: ${fullBuildCmd}\n`);
    execSync(fullBuildCmd, { stdio: 'inherit' });

    // Store the build hash on the host (dist/ is on the host mount)
    writeFileSync(buildHashPath, buildHash + '\n');
  }
  t.buildEnd = Date.now();

  /* ---- tests ----------------------------------------------------- */
  console.log('\nRunning snapshot tests...');
  t.testsStart = Date.now();

  if (suite === 'components') {
    // Bypass wireit: start server ourselves + run playwright directly.
    // This avoids wireit re-evaluating the build dependency entirely.
    const forwardedArgs = extraArgs ? ` ${extraArgs}` : '';
    const testShell = [
      // Start the SSR server in background
      'PORT=4201 node /work/projects/angular/e2e-app/dist/server/server.mjs &',
      'SERVER_PID=$!',
      // Wait for the server to be ready (up to 30s)
      `node -e "
        const http = require('http');
        const start = Date.now();
        const tryConnect = () => {
          http.get('http://localhost:4201', (res) => {
            res.resume();
            process.exit(0);
          }).on('error', () => {
            if (Date.now() - start > 30000) {
              console.error('Server did not start within 30s');
              process.exit(1);
            }
            setTimeout(tryConnect, 300);
          });
        };
        tryConnect();
      "`,
      // Run playwright from the e2e project directory
      `cd /work/projects/components/e2e && npx playwright test${forwardedArgs}`,
      // Capture exit code, clean up server
      'TEST_EXIT=$?',
      'kill $SERVER_PID 2>/dev/null; wait $SERVER_PID 2>/dev/null',
      'exit $TEST_EXIT'
    ].join('\n');

    // Write shell script to a temp file to avoid escaping issues
    const tempScriptPath = join(tmpdir(), `.df-snapshot-run-${Date.now()}.sh`);
    writeFileSync(tempScriptPath, testShell, { mode: 0o755 });

    const testsCmd = `podman run --rm ${podmanFlags} -v "${tempScriptPath}":/tmp/run.sh:ro ${image} sh /tmp/run.sh`;
    console.log(`Running: playwright test (bypassing wireit)${forwardedArgs ? ` with args:${forwardedArgs}` : ''}\n`);
    try {
      execSync(testsCmd, { stdio: 'inherit' });
    } finally {
      try {
        unlinkSync(tempScriptPath);
      } catch {}
    }
  } else if (suite === 'react') {
    // Verify React against the committed Angular references without updating them.
    execFileSync(
      'podman',
      [
        'run',
        '--rm',
        '-v',
        `${cwd}:/work`,
        '-v',
        `${NM_VOLUME}:/work/node_modules`,
        '-v',
        `${NPM_CACHE_VOLUME}:/root/.npm`,
        '-v',
        `${NG_CACHE_VOLUME}:/work/.angular/cache`,
        ...(tempNpmrcPath ? ['-v', `${tempNpmrcPath}:/root/.npmrc:ro`] : []),
        ...npmEnvironment.flatMap((name) => ['-e', name]),
        '-w',
        '/work',
        '-e',
        'CI=1',
        image,
        'npm',
        'run',
        npmScript,
        '--',
        ...filteredArgs.slice(1)
      ],
      { stdio: 'inherit' }
    );
  } else {
    // Demo suite: use the standard wireit path
    const forwardedArgs = extraArgs ? ` -- ${extraArgs}` : '';
    const testsCmd = `podman run --rm ${baseFlags} sh -c "npm run ${npmScript}${forwardedArgs}"`;
    console.log(`Running: ${testsCmd}\n`);
    execSync(testsCmd, { stdio: 'inherit' });
  }

  t.testsEnd = Date.now();
} catch (e) {
  failed = true;
  if (e.code) {
    console.error(`\nFailed to run podman: ${e.message}`);
  }
} finally {
  if (tempNpmrcPath)
    try {
      unlinkSync(tempNpmrcPath);
    } catch {}

  const now = Date.now();
  const setupMs = t.setupEnd - t.start;
  const depsMs = t.depsEnd != null ? t.depsEnd - t.depsStart : null;
  const buildMs = t.buildEnd != null ? t.buildEnd - t.buildStart : null;
  const testsMs = t.testsEnd != null ? t.testsEnd - t.testsStart : null;
  const totalMs = now - t.start;
  const overheadMs = totalMs - setupMs - (depsMs ?? 0) - (buildMs ?? 0) - (testsMs ?? 0);

  console.log('');
  console.log('\u2500'.repeat(50));
  console.log(suite === 'react' ? '  React snapshot verification report' : '  Snapshot generation report');
  console.log('\u2500'.repeat(50));
  console.log(`  Setup (Podman):          ${formatDuration(setupMs)}`);
  if (needsInstall) {
    console.log(`  Dependencies (npm ci):   ${depsMs != null ? formatDuration(depsMs) : '\u2014'}`);
  } else {
    console.log(`  Dependencies:            skipped (cached)`);
  }
  if (suite === 'react') {
    console.log('  Build:                   included in snapshot testing (Wireit)');
  } else if (needsBuild) {
    console.log(`  Build (ng build):        ${buildMs != null ? formatDuration(buildMs) : '\u2014'}`);
  } else {
    console.log(`  Build:                   skipped (cached)`);
  }
  console.log(`  Snapshot testing:        ${testsMs != null ? formatDuration(testsMs) : '\u2014'}`);
  console.log(`  Overhead:                ${formatDuration(overheadMs)}`);
  console.log('\u2500'.repeat(50));
  console.log(`  Total:                   ${formatDuration(totalMs)}`);
  console.log('\u2500'.repeat(50));
  console.log('');
}

if (failed) process.exit(1);
