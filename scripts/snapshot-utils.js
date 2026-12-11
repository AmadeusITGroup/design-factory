import { spawnSync } from 'node:child_process';
import { PNG } from 'pngjs';

export const COMPONENT_SNAPSHOT_ROOT = 'projects/components/e2e/src/specs/_snapshots';
export const PORTAL_SNAPSHOT_ROOT = 'projects/portal/e2e/src/specs/_snapshots';
export const SNAPSHOT_ROOTS = [COMPONENT_SNAPSHOT_ROOT, PORTAL_SNAPSHOT_ROOT];

export function runGit(repoRoot, args, encoding = 'utf8') {
  const result = spawnSync('git', args, {
    cwd: repoRoot,
    encoding: encoding === 'buffer' ? null : encoding,
    maxBuffer: 100 * 1024 * 1024
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    const stderr = Buffer.isBuffer(result.stderr) ? result.stderr.toString('utf8') : result.stderr;
    throw new Error(`git ${args[0]} failed: ${stderr.trim()}`);
  }

  return result.stdout;
}

export function isPng(filePath) {
  return filePath?.toLowerCase().endsWith('.png');
}

export function readBaseImage(repoRoot, baseSha, filePath) {
  return runGit(repoRoot, ['show', `${baseSha}:${filePath}`], 'buffer');
}

export function arePngBuffersPixelIdentical(beforeBuffer, afterBuffer) {
  const before = PNG.sync.read(beforeBuffer);
  const after = PNG.sync.read(afterBuffer);

  return (
    before.width === after.width &&
    before.height === after.height &&
    Buffer.from(before.data).equals(Buffer.from(after.data))
  );
}
