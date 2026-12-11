import { getSystemPath, normalize } from '@angular-devkit/core';
import { TempScopedNodeJsSyncHost } from '@angular-devkit/core/node/testing';
import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner, UnitTestTree } from '@angular-devkit/schematics/testing';
import { readdirSync, readFileSync, rmSync, statSync } from 'fs';
import assert from 'node:assert';
import { join, relative, sep } from 'path';

export interface ComponentMigrationTestContext {
  host: TempScopedNodeJsSyncHost;
  tree: UnitTestTree;
  tmpDirPath: string;
  previousWorkingDir: string;
  logs: string[];
}

const commonTestCaseRoot = join(__dirname, 'test-cases', 'common');

function toTreePath(filePath: string): string {
  return `/${filePath.split(sep).join('/')}`;
}

const textEncoder = new TextEncoder();

function writeFixtureDirectory(host: TempScopedNodeJsSyncHost, sourceDir: string, rootDir = sourceDir) {
  for (const entry of readdirSync(sourceDir)) {
    const entryPath = join(sourceDir, entry);
    if (statSync(entryPath).isDirectory()) {
      writeFixtureDirectory(host, entryPath, rootDir);
      continue;
    }

    const treePath = toTreePath(relative(rootDir, entryPath));
    host.sync.write(normalize(treePath), textEncoder.encode(readFileSync(entryPath, 'utf-8')).buffer);
  }
}

export function setupComponentMigrationTest(
  runner: SchematicTestRunner,
  testCaseRoot: string
): ComponentMigrationTestContext {
  const host = new TempScopedNodeJsSyncHost();
  const tree = new UnitTestTree(new HostTree(host));
  const logs: string[] = [];
  runner.logger.subscribe((entry) => logs.push(entry.message));

  writeFixtureDirectory(host, commonTestCaseRoot);
  writeFixtureDirectory(host, join(testCaseRoot, 'test-cases', 'input'));

  const previousWorkingDir = process.cwd();
  const tmpDirPath = getSystemPath(host.root);
  process.chdir(tmpDirPath);

  return { host, tree, tmpDirPath, previousWorkingDir, logs };
}

export function cleanupComponentMigrationTest(context: ComponentMigrationTestContext) {
  process.chdir(context.previousWorkingDir);
  rmSync(context.tmpDirPath, { recursive: true, force: true });
}

function normalizeLineEndings(content: string): string {
  return content.replace(/\r\n/g, '\n');
}

export function expectTestCaseOutputFile(tree: UnitTestTree, testCaseRoot: string, filePath: string) {
  const outputDir = join(testCaseRoot, 'test-cases', 'output');
  const treePath = toTreePath(filePath);
  assert.equal(
    normalizeLineEndings(tree.readContent(treePath)),
    normalizeLineEndings(readFileSync(join(outputDir, filePath), 'utf-8')),
    treePath
  );
}

function getTreeSnapshot(tree: UnitTestTree): Map<string, string> {
  return new Map(tree.files.sort().map((filePath) => [filePath, tree.readContent(filePath)]));
}

export async function expectSchematicIdempotent(
  runner: SchematicTestRunner,
  schematicName: string,
  context: ComponentMigrationTestContext
) {
  await runner.runSchematic(schematicName, { project: 'app' }, context.tree);
  const once = getTreeSnapshot(context.tree);

  await runner.runSchematic(schematicName, { project: 'app' }, context.tree);
  assert.deepEqual(getTreeSnapshot(context.tree), once);
}
