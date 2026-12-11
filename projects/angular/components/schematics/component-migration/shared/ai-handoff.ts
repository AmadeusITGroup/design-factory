import { SchematicsException, Tree } from '@angular-devkit/schematics';
import { readFileSync } from 'fs';
import { join } from 'path';

function readHandoffSourceFile(path: string): string {
  try {
    return readFileSync(path, 'utf-8');
  } catch {
    throw new SchematicsException(`Could not find migration handoff file "${path}".`);
  }
}

function writeTextFile(tree: Tree, path: string, content: string) {
  if (tree.exists(path)) {
    if (tree.read(path)?.toString('utf-8') === content) {
      return;
    }

    tree.overwrite(path, content);
    return;
  }

  tree.create(path, content);
}

export function writeAiMigrationHandoff(tree: Tree, componentId: string) {
  writeTextFile(tree, '.df-migration/prompt.md', readHandoffSourceFile(join(__dirname, '..', 'ai', 'prompt.md')));

  writeTextFile(
    tree,
    `.df-migration/${componentId}/guide.md`,
    readHandoffSourceFile(join(__dirname, '..', componentId, 'guide.md'))
  );
}
