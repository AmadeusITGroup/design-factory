import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';

const version = process.argv[2];
const depVersion =
  version.includes('-') || process.argv[3] !== '--caret-dependencies'
    ? version
    : `^${version.split('.', 2).join('.')}.0`;

const mainPackage = JSON.parse(await readFile(join(import.meta.dirname, '../package.json'), 'utf-8'));
const workspaces = await Promise.all(
  mainPackage.workspaces.map(async (workspace) => {
    const packagePath = join(import.meta.dirname, '..', workspace, 'package.json');
    const packageJson = JSON.parse(await readFile(packagePath, 'utf-8'));
    return { packageJson, packagePath };
  })
);
const workspaceNames = new Set(workspaces.map((pkg) => pkg.packageJson.name));

for (const workspace of workspaces) {
  workspace.packageJson.version = version;

  // Update internal dependencies versions
  for (const depType of ['dependencies', 'peerDependencies', 'devDependencies']) {
    if (workspace.packageJson[depType]) {
      for (const depName of Object.keys(workspace.packageJson[depType])) {
        if (workspaceNames.has(depName)) {
          workspace.packageJson[depType][depName] = depVersion;
        }
      }
    }
  }

  await writeFile(workspace.packagePath, JSON.stringify(workspace.packageJson, null, 2) + '\n', 'utf-8');
}

console.log(`Updated version to ${version} in all workspaces.`);

mainPackage.version = version;
await writeFile(join(import.meta.dirname, '../package.json'), JSON.stringify(mainPackage, null, 2) + '\n', 'utf-8');

console.log(`Updated version to ${version} in main package.json.`);
