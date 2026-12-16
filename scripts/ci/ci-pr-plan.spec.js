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

test('skips both E2E suites for empty diffs and repository documentation', () => {
  for (const paths of [[], ['README.md', 'doc/CI.md', 'doc/AI/diagram.svg']]) {
    const plan = planCi(paths);
    assert.equal(plan.componentE2E, false);
    assert.equal(plan.portalE2E, false);
  }
});

test('runs only portal E2E for portal and A2UI changes, including rendered Markdown', () => {
  const page = 'projects/portal/portal-app/pages/foundations/typography.md';
  const a2ui = 'projects/angular/a2ui/package.json';
  for (const paths of [[page], [a2ui], ['README.md', page, a2ui]]) {
    const plan = planCi(paths);
    assert.equal(plan.componentE2E, false);
    assert.equal(plan.portalE2E, true);
  }
});

test('runs both E2E suites if any change falls outside portal, A2UI and repository documentation', () => {
  for (const path of [
    'projects/angular/components/src/button/button.ts',
    'projects/design-factory/package.json',
    'projects/styles/scss/core.scss',
    'projects/portal-tools/index.ts',
    'package-lock.json',
    '.github/workflows/pr-checks.yml',
    'new-workspace/index.ts'
  ]) {
    const plan = planCi(['projects/portal/demos/package.json', path]);
    assert.equal(plan.componentE2E, true, path);
    assert.equal(plan.portalE2E, true, path);
  }
});
