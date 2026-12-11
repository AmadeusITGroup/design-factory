export const SNAPSHOT_COMMENT_MARKER = '<!-- snapshot-review-report -->';

export function renderSnapshotComment(summary, artifactUrl) {
  const total = summary.snapshots.length;
  const lines = [SNAPSHOT_COMMENT_MARKER, `### Snapshot changes${total === 0 ? '' : ` (${total})`}`];

  if (total === 0) {
    lines.push('No snapshot changes in this pull request.');
    return `${lines.join('\n')}\n`;
  }

  const reportUrl = new URL(artifactUrl);
  if (reportUrl.protocol !== 'https:') throw new Error('The snapshot report URL must use HTTPS');
  const counts = summary.snapshots.reduce(
    (result, snapshot) => {
      if (snapshot.status === 'added' || snapshot.status === 'copied') result.added++;
      else if (snapshot.status === 'deleted') result.removed++;
      else result.modified++;
      return result;
    },
    { modified: 0, added: 0, removed: 0 }
  );
  lines.push(
    `**${counts.modified} modified · ${counts.added} added · ${counts.removed} removed**  `,
    `[Open report](${reportUrl})`
  );
  return `${lines.join('\n')}\n`;
}
