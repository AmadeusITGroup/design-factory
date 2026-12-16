import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

export function planCi(paths) {
  // Portal Markdown is rendered, so only ignore repository documentation.
  const inputs = paths.filter((path) => !path.startsWith('doc/') && !/^[^/]+\.md$/i.test(path));
  return {
    // Review only official component and portal baseline PNGs.
    snapshotReview: paths.some(
      (path) => /^projects\/(components|portal)\/e2e\/src\/specs\/_snapshots\//.test(path) && /\.png$/i.test(path)
    ),
    reactChecks: paths.some((path) => path.startsWith('projects/react/')),
    componentE2E: inputs.some(
      (path) => !path.startsWith('projects/portal/') && !path.startsWith('projects/angular/a2ui/')
    ),
    portalE2E: inputs.length > 0
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({ options: { base: { type: 'string', default: 'HEAD' } } });
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  const base = git('rev-parse', '--verify', '--end-of-options', `${values.base}^{commit}`).trim();
  // Keep deleted paths and both sides of renames. Git diff omits untracked files.
  const tracked = git('diff', '--name-only', '--no-renames', '-z', base, '--');
  const untracked = git('ls-files', '--others', '--exclude-standard', '-z');
  const plan = planCi((tracked + untracked).split('\0').filter(Boolean));
  console.log(JSON.stringify(plan, null, 2));
  if (process.env.GITHUB_OUTPUT) {
    const outputs = Object.entries(plan).map(([name, value]) => `${name}=${value}`);
    appendFileSync(process.env.GITHUB_OUTPUT, outputs.join('\n') + '\n');
  }
}
