import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const runner = new SchematicTestRunner('migrations', require.resolve('../../migration.json'));

async function migrate(files: Record<string, string>) {
  const tree = new HostTree();
  for (const [file, text] of Object.entries(files)) {
    tree.create(file, text);
  }
  await runner.runSchematic('rename-tokens', {}, tree);
  return tree;
}

describe('version 23 token rename migration', () => {
  it('renames the backdrop token in stylesheets, templates and component styles', async () => {
    const tree = await migrate({
      'src/styles.css': '.overlay { background: var(--df-color-backdrop-background); }',
      'src/theme.scss': `@use '@design-factory/tokens/scss/vars-light' as tokens;
$backdrop: $df-color-backdrop-background;
$module-backdrop: tokens.$df-color-backdrop-background;
.overlay { --df-color-backdrop-background: red; }`,
      'src/app/app.html': '<div style="background: var(--df-color-backdrop-background)"></div>',
      'src/app/app.ts': "@Component({ styles: ':host { background: var(--df-color-backdrop-background); }' })"
    });

    assert.equal(tree.readText('src/styles.css'), '.overlay { background: var(--df-color-backdrop-main-background); }');
    assert.equal(
      tree.readText('src/theme.scss'),
      `@use '@design-factory/tokens/scss/vars-light' as tokens;
$backdrop: $df-color-backdrop-main-background;
$module-backdrop: tokens.$df-color-backdrop-main-background;
.overlay { --df-color-backdrop-main-background: red; }`
    );
    assert.equal(
      tree.readText('src/app/app.html'),
      '<div style="background: var(--df-color-backdrop-main-background)"></div>'
    );
    assert.equal(
      tree.readText('src/app/app.ts'),
      "@Component({ styles: ':host { background: var(--df-color-backdrop-main-background); }' })"
    );
  });

  it('leaves longer names, other files and dependencies untouched', async () => {
    const unchanged = {
      'src/styles.scss': `.a { color: var(--df-color-backdrop-background-dim); }
.b { color: var(--my-df-color-backdrop-background); }
.c { color: var(--df-color-backdrop-main-background); }`,
      'src/notes.md': 'var(--df-color-backdrop-background)',
      'node_modules/lib/styles.css': '.a { color: var(--df-color-backdrop-background); }'
    };
    const tree = await migrate(unchanged);

    for (const [file, text] of Object.entries(unchanged)) {
      assert.equal(tree.readText(file), text);
    }
  });
});
