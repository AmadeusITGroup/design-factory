import { access, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { arePngBuffersPixelIdentical, isPng, readBaseImage, runGit, SNAPSHOT_ROOTS } from './snapshot-utils.js';

function getChangedPngs() {
  return runGit(process.cwd(), ['diff', '--name-only', '--diff-filter=M', '-z', 'HEAD', '--', ...SNAPSHOT_ROOTS])
    .split('\0')
    .filter(isPng);
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return false;
  }
}

async function removePixelIdenticalChanges() {
  let restoredCount = 0;

  for (const filePath of getChangedPngs()) {
    const currentPath = path.resolve(filePath);
    if (!(await fileExists(currentPath))) continue;

    const currentBuffer = await readFile(currentPath);
    const baseBuffer = readBaseImage(process.cwd(), 'HEAD', filePath);

    if (!arePngBuffersPixelIdentical(baseBuffer, currentBuffer)) continue;

    await writeFile(currentPath, baseBuffer);
    restoredCount++;
    console.log(`Restored byte-identical snapshot: ${filePath}`);
  }

  console.log(`Restored ${restoredCount} pixel-identical snapshot${restoredCount === 1 ? '' : 's'}.`);
}

removePixelIdenticalChanges().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
