import { readFileSync, writeFileSync } from 'fs';

const packageJson = JSON.parse(readFileSync(process.argv[2], 'utf-8'));

delete packageJson.scripts;
delete packageJson.devDependencies;
delete packageJson.wireit;

const cleanUpDist = (exportEntry) => exportEntry.replace(/^\.\/dist\//, './');

for (const key of Object.keys(packageJson.exports ?? {})) {
  const pkgExport = packageJson.exports[key];
  if (typeof pkgExport === 'string') {
    packageJson.exports[key] = cleanUpDist(pkgExport);
    continue;
  }
  for (const subKey of Object.keys(pkgExport)) {
    pkgExport[subKey] = cleanUpDist(pkgExport[subKey]);
  }
}

writeFileSync(process.argv[2], JSON.stringify(packageJson, null, 2) + '\n', 'utf-8');
