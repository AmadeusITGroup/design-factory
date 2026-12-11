import { Rule, Tree } from '@angular-devkit/schematics';
import { generateRuleContent, resolveAiDocsPath, MARKER_OPEN, MARKER_CLOSE } from './content';

const AGENTS_PATH = '/AGENTS.md';
const CLAUDE_PATH = '/CLAUDE.md';

/** Build the full marked block (paired markers around the generated content). */
function buildBlock(content: string): string {
  return `${MARKER_OPEN}\n${content}\n${MARKER_CLOSE}`;
}

/**
 * Find the end offset of a legacy (unclosed) AI-rules block that starts at `open`.
 *
 * Legacy blocks have only the opening marker followed by the generated rule
 * content, whose first line is the `## Design Factory` heading. The block runs
 * until the next markdown heading after that title, or to end of file. Bounding
 * at the next heading preserves any user content placed after the legacy block.
 */
function legacyBlockEnd(text: string, open: number): number {
  const headingRe = /^#{1,6}\s/gm;
  headingRe.lastIndex = open;
  const title = headingRe.exec(text); // the rules title heading
  if (!title) {
    return text.length;
  }
  const next = headingRe.exec(text); // the next heading after the title
  if (!next) {
    return text.length;
  }
  // Trim back over the blank line(s) separating the block from the next heading
  // so they stay with the user content rather than being absorbed into the block.
  let end = next.index;
  while (end > open && text[end - 1] === '\n') {
    end--;
  }
  return end;
}

/**
 * Insert or replace the AI-rules block in a file.
 * - Paired markers present → replace between them (in place).
 * - Only the opening marker present (legacy block) → replace the rules section
 *   only, preserving any user content that follows it.
 * - No marker → append a fresh block.
 */
function upsertBlock(tree: Tree, filePath: string, block: string): void {
  if (!tree.exists(filePath)) {
    tree.create(filePath, `${block}\n`);
    return;
  }
  const existing = tree.readText(filePath);
  const open = existing.indexOf(MARKER_OPEN);
  if (open === -1) {
    const recorder = tree.beginUpdate(filePath);
    recorder.insertRight(existing.length, `\n\n${block}\n`);
    tree.commitUpdate(recorder);
    return;
  }
  const closeIdx = existing.indexOf(MARKER_CLOSE, open);
  const end = closeIdx === -1 ? legacyBlockEnd(existing, open) : closeIdx + MARKER_CLOSE.length;
  const updated = existing.slice(0, open) + block + existing.slice(end);
  if (updated === existing) {
    return;
  }
  tree.overwrite(filePath, updated);
}

export default function aiRules(): Rule {
  return (tree: Tree) => {
    const legacyPath = resolveAiDocsPath(process.cwd(), 'design-factory');
    const angularPath = resolveAiDocsPath(process.cwd(), 'angular');
    const block = buildBlock(generateRuleContent(legacyPath, angularPath));

    upsertBlock(tree, AGENTS_PATH, block); // always
    if (tree.exists(CLAUDE_PATH)) {
      upsertBlock(tree, CLAUDE_PATH, block); // only if present
    }
    return tree;
  };
}
