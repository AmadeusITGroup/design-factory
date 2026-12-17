import { TmplAstElement } from '@angular/compiler';
import * as ts from 'typescript';
import { applyTemplateEdits, getStartTagInsertOffset, TemplateEdit } from '../../shared/template-edits';

const NEW_IMPORT_PATTERN = /^import \{ [^}]+ \} from '@design-factory\/angular\/list-group';\n$/;
const ARRAY_APPEND_PATTERN = /^(, [\w$]+)+$/;

/** Returns the indentation of the last attribute that starts its own line, or `null` for a single-line start tag. */
function getMultilineAttributeIndent(element: TmplAstElement): string | null {
  const content = element.startSourceSpan.start.file.content;
  if (!content.slice(element.startSourceSpan.start.offset, element.startSourceSpan.end.offset).includes('\n')) {
    return null;
  }

  const attributeStarts = [...element.attributes, ...element.inputs, ...element.outputs, ...element.references]
    .map((attribute) => attribute.sourceSpan.start.offset)
    .sort((a, b) => b - a);
  for (const start of attributeStarts) {
    const indent = content.slice(content.lastIndexOf('\n', start - 1) + 1, start);
    if (/^[ \t]*$/.test(indent)) {
      return indent;
    }
  }
  return null;
}

/**
 * Inserts attributes in a start tag while keeping its layout: one attribute per line in a multi-line tag, and single
 * spaces in a single-line tag.
 */
export function insertListGroupAttributes(element: TmplAstElement, attributes: string[], edits: TemplateEdit[]) {
  if (attributes.length === 0) {
    return;
  }

  const content = element.startSourceSpan.start.file.content;
  const offset = getStartTagInsertOffset(element);
  const indent = getMultilineAttributeIndent(element);
  const lineStart = content.lastIndexOf('\n', offset - 1) + 1;

  if (indent !== null && /^[ \t]*$/.test(content.slice(lineStart, offset))) {
    edits.push({ start: lineStart, end: lineStart, text: attributes.map((a) => `${indent}${a}\n`).join('') });
    return;
  }

  const skippedWhitespace = indent === null ? /\s/ : /[ \t]/;
  let insertOffset = offset;
  while (insertOffset > 0 && skippedWhitespace.test(content[insertOffset - 1])) {
    insertOffset--;
  }
  edits.push({
    start: insertOffset,
    end: insertOffset,
    text: indent === null ? ` ${attributes.join(' ')}` : attributes.map((a) => `\n${indent}${a}`).join('')
  });
}

/**
 * Applies the edits of a start tag as a single edit. When the attribute on the tag name line was removed, the next
 * attribute moves up so that the tag name is not left alone on its line.
 */
export function pushListGroupStartTagEdits(element: TmplAstElement, tagEdits: TemplateEdit[], edits: TemplateEdit[]) {
  const start = element.startSourceSpan.start.offset;
  const end = element.startSourceSpan.end.offset;
  const insideEdits = tagEdits.filter((edit) => edit.start >= start && edit.end <= end);
  edits.push(...tagEdits.filter((edit) => !insideEdits.includes(edit)));
  if (insideEdits.length === 0) {
    return;
  }

  const original = element.startSourceSpan.start.file.content.slice(start, end);
  let text = applyTemplateEdits(
    original,
    insideEdits.map((edit) => ({ ...edit, start: edit.start - start, end: edit.end - start }))
  );
  const tagNameLength = element.name.length + 1;
  if (
    /^[ \t]+[^\s>/]/.test(original.slice(tagNameLength)) &&
    /^[ \t]*\r?\n\s*[^\s>/]/.test(text.slice(tagNameLength))
  ) {
    text = `${text.slice(0, tagNameLength)} ${text.slice(tagNameLength).trimStart()}`;
  }
  edits.push({ start, end, text });
}

function findMultilineArrayEndingAt(sourceFile: ts.SourceFile, offset: number): ts.ArrayLiteralExpression | null {
  let found: ts.ArrayLiteralExpression | null = null;
  const visit = (node: ts.Node) => {
    if (found || offset < node.getStart(sourceFile) || offset > node.getEnd()) {
      return;
    }
    if (
      ts.isArrayLiteralExpression(node) &&
      node.elements.length > 0 &&
      node.elements[node.elements.length - 1].getEnd() === offset &&
      sourceFile.text.slice(node.getStart(sourceFile), node.elements[0].getStart(sourceFile)).includes('\n')
    ) {
      found = node;
      return;
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return found;
}

/**
 * Adjusts the import edits of the shared helpers to the surrounding code: a new import declaration goes after the last
 * import, and symbols added to a multi-line array go one per line.
 */
export function formatListGroupSourceEdits(sourceFile: ts.SourceFile, edits: TemplateEdit[]): TemplateEdit[] {
  const imports = sourceFile.statements.filter(ts.isImportDeclaration);
  const lastImport = imports[imports.length - 1];
  const firstStatementStart = sourceFile.statements[0]?.getStart(sourceFile);

  return edits.map((edit) => {
    if (edit.start !== edit.end) {
      return edit;
    }
    if (lastImport && edit.start === firstStatementStart && NEW_IMPORT_PATTERN.test(edit.text)) {
      const end = lastImport.getEnd();
      return { start: end, end, text: `\n${edit.text.slice(0, -1)}` };
    }
    const array = ARRAY_APPEND_PATTERN.test(edit.text) ? findMultilineArrayEndingAt(sourceFile, edit.start) : null;
    if (array) {
      const firstElementStart = array.elements[0].getStart(sourceFile);
      const indent = sourceFile.text.slice(
        sourceFile.text.lastIndexOf('\n', firstElementStart - 1) + 1,
        firstElementStart
      );
      const symbols = edit.text.slice(2).split(', ');
      return { ...edit, text: symbols.map((symbol) => `,\n${indent}${symbol}`).join('') };
    }
    return edit;
  });
}
