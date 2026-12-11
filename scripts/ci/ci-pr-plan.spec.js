import assert from 'node:assert/strict';
import { test } from 'node:test';
import { planCi } from './ci-pr-plan.js';

test('selects snapshot review for official component and portal PNG baselines', () => {
  for (const [suite, project] of [
    ['components', 'angular'],
    ['portal', 'portal']
  ]) {
    const baseline = `projects/${suite}/e2e/src/specs/_snapshots/${project}/example image.PNG`;
    assert.equal(planCi(['README.md', baseline]).snapshotReview, true);
  }
});

test('skips snapshot review for other paths and an empty diff', () => {
  const specs = 'projects/components/e2e/src/specs';
  assert.equal(planCi([]).snapshotReview, false);
  assert.equal(
    planCi([
      `${specs}/_local/example.png`,
      `${specs}/_a11y/example.yml`,
      `${specs}/_snapshots/note.txt`,
      'projects/portal/portal-app/assets/example.png'
    ]).snapshotReview,
    false
  );
});

test('selects React checks for changes under the React workspace', () => {
  assert.equal(planCi(['README.md', 'projects/react/components/src/index.ts']).reactChecks, true);
  assert.equal(planCi(['projects/react/e2e-app/package.json']).reactChecks, true);
});

test('skips React checks for paths outside the React workspace and an empty diff', () => {
  assert.equal(planCi([]).reactChecks, false);
  assert.equal(
    planCi(['projects/components/e2e/react-components.json', 'projects/react-tools/package.json']).reactChecks,
    false
  );
});
