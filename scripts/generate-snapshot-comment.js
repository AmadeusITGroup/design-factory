import { readFile, writeFile } from 'node:fs/promises';
import { renderSnapshotComment } from './render-snapshot-comment.js';

const summary = JSON.parse(await readFile('snapshot-report/summary.json', 'utf8'));
const comment = renderSnapshotComment(summary, process.env.ARTIFACT_URL);

await writeFile('snapshot-report/comment.md', comment);
