import { SchematicTestRunner, UnitTestTree } from '@angular-devkit/schematics/testing';
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert';
import { generateRuleContent, MARKER_OPEN, MARKER_CLOSE } from './content';

describe('ai-rules schematic', () => {
  const schematicRunner = new SchematicTestRunner('schematics', require.resolve('../collection.json'));

  let workspace: UnitTestTree;

  async function createWorkspaceWithApp(): Promise<UnitTestTree> {
    const app = await schematicRunner.runExternalSchematic(
      '@schematics/angular',
      'application',
      { name: 'app', style: 'scss' },
      workspace
    );
    return app;
  }

  function runAiRulesSchematic(appTree: UnitTestTree): Promise<UnitTestTree> {
    return schematicRunner.runSchematic('ai-rules', {}, appTree);
  }

  beforeEach(async () => {
    workspace = await schematicRunner.runExternalSchematic('@schematics/angular', 'workspace', {
      name: 'workspace',
      newProjectRoot: 'projects',
      version: '16.1.4'
    });
  });

  it('should create AGENTS.md with rule content', async () => {
    const appTree = await createWorkspaceWithApp();
    const tree = await runAiRulesSchematic(appTree);
    assert.ok(tree.exists('/AGENTS.md'));
    const content = tree.readContent('/AGENTS.md');
    assert.ok(content.includes(MARKER_OPEN));
    assert.ok(content.includes('Design Factory – AI Rules'));
    assert.ok(content.includes('api.md'));
    assert.ok(content.includes('docs/components/'));
    assert.ok(content.includes('docs/demos/'));
  });

  it('should append to existing AGENTS.md without duplicating', async () => {
    const appTree = await createWorkspaceWithApp();
    appTree.create('/AGENTS.md', '# My Project\n\nExisting rules here.\n');
    const tree = await runAiRulesSchematic(appTree);
    const content = tree.readContent('/AGENTS.md');
    assert.ok(content.startsWith('# My Project'));
    assert.ok(content.includes(MARKER_OPEN));
    assert.ok(content.includes('Design Factory – AI Rules'));
  });

  it('should be idempotent (running twice does not duplicate content)', async () => {
    const appTree = await createWorkspaceWithApp();
    const firstRun = await runAiRulesSchematic(appTree);
    const secondRun = await runAiRulesSchematic(firstRun);

    const agents = secondRun.readContent('/AGENTS.md');
    const openCount = agents.split(MARKER_OPEN).length - 1;
    const closeCount = agents.split(MARKER_CLOSE).length - 1;
    assert.strictEqual(openCount, 1, 'AGENTS.md should contain MARKER_OPEN exactly once');
    assert.strictEqual(closeCount, 1, 'AGENTS.md should contain MARKER_CLOSE exactly once');
  });

  it('creates AGENTS.md and references both bundles', async () => {
    const appTree = await createWorkspaceWithApp();
    const tree = await runAiRulesSchematic(appTree);
    const content = tree.readContent('/AGENTS.md');
    assert.ok(content.includes('@design-factory/design-factory'), 'should reference legacy bundle');
    assert.ok(content.includes('@design-factory/angular'), 'should reference angular bundle');
    assert.ok(content.includes(MARKER_OPEN));
    assert.ok(content.includes(MARKER_CLOSE));
  });

  it('updates CLAUDE.md only if it already exists', async () => {
    const appTree = await createWorkspaceWithApp();
    appTree.create('/CLAUDE.md', '# Project\n');
    const tree = await runAiRulesSchematic(appTree);
    assert.ok(tree.readContent('/CLAUDE.md').includes('Design Factory'));
  });

  it('does NOT create CLAUDE.md when absent', async () => {
    const appTree = await createWorkspaceWithApp();
    const tree = await runAiRulesSchematic(appTree);
    assert.ok(!tree.exists('/CLAUDE.md'));
  });

  it('replaces a stale block in place (single legacy marker upgraded)', async () => {
    const appTree = await createWorkspaceWithApp();
    appTree.create(
      '/AGENTS.md',
      `# Project\n\n${MARKER_OPEN}\n## Design Factory – AI Rules\nOLD single-package content\n`
    );
    const tree = await runAiRulesSchematic(appTree);
    const content = tree.readContent('/AGENTS.md');
    assert.ok(content.startsWith('# Project'));
    assert.ok(!content.includes('OLD single-package content'));
    assert.ok(content.includes('@design-factory/angular'), 'should reference angular bundle');
    const openCount = content.split(MARKER_OPEN).length - 1;
    assert.strictEqual(openCount, 1, 'exactly one rules block');
  });

  it('preserves user content placed after a legacy single-marker block', async () => {
    const appTree = await createWorkspaceWithApp();
    appTree.create(
      '/AGENTS.md',
      `# Project\n\n${MARKER_OPEN}\n## Design Factory – AI Rules\nOLD single-package content\n\n## My own rules\nKeep this section.\n`
    );
    const tree = await runAiRulesSchematic(appTree);
    const content = tree.readContent('/AGENTS.md');
    assert.ok(!content.includes('OLD single-package content'), 'stale rules dropped');
    assert.ok(content.includes('## My own rules'), 'user heading preserved');
    assert.ok(content.includes('Keep this section.'), 'user content preserved');
    assert.ok(content.includes('@design-factory/angular'), 'should reference angular bundle');
    const openCount = content.split(MARKER_OPEN).length - 1;
    assert.strictEqual(openCount, 1, 'exactly one rules block');
  });
});

describe('generateRuleContent', () => {
  const content = generateRuleContent(
    'node_modules/@design-factory/design-factory/.ai',
    'node_modules/@design-factory/angular/.ai'
  );

  it('references both package bundles', () => {
    assert.ok(content.includes('@design-factory/design-factory/.ai'), 'should reference legacy bundle path');
    assert.ok(content.includes('@design-factory/angular/.ai'), 'should reference angular bundle path');
  });

  it('instructs to prefer angular and heed deprecation banners', () => {
    assert.ok(content.toLowerCase().includes('prefer'), 'should contain "prefer"');
    assert.ok(content.includes('@design-factory/angular'), 'should reference @design-factory/angular');
    assert.ok(content.toUpperCase().includes('CRITICAL'), 'should contain "CRITICAL"');
  });

  it('exports MARKER_OPEN and MARKER_CLOSE', () => {
    assert.ok(MARKER_OPEN.startsWith('<!--'), 'MARKER_OPEN should be an HTML comment');
    assert.ok(MARKER_CLOSE.startsWith('<!--'), 'MARKER_CLOSE should be an HTML comment');
    assert.ok(MARKER_CLOSE.includes('/'), 'MARKER_CLOSE should be a closing comment');
    assert.strictEqual(MARKER_OPEN, '<!-- design-factory-ai-rules -->', 'MARKER_OPEN should have the expected value');
  });
});
