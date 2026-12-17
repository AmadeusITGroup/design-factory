import { TmplAstBoundText, TmplAstElement, TmplAstNode, TmplAstText } from '@angular/compiler';
import { getDescendantElements, getElementInnerSource, getStaticClassTokens } from '../../shared/template-edits';
import { getTemplateElementIndent, MigrationTodo } from '../../shared/todo-comments';

export type StructuredPart = 'content' | 'title' | 'description' | 'trailing';

export interface StructuredItemMigration {
  /** Replacement for everything between the item start and end tags. */
  innerSource: string;
  /** Static class tokens to remove from the item. */
  removedClasses: string[];
  /** Structured parts used by the generated markup. */
  parts: StructuredPart[];
}

export const STRUCTURED_CONTENT_TODO: MigrationTodo = {
  code: 'list-group.structured-content',
  message:
    'This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide.'
};

const LAYOUT_CLASS_PATTERN =
  /^(d-(inline-)?flex|flex(-.+)?|justify-content-.+|align-(items|self)-.+|gap-.+|w-100|row|col(-.+)?)$/;
const ROW_CLASSES = new Set(['d-flex', 'justify-content-between', 'align-items-center', 'align-items-start', 'w-100']);
const MARGIN_CLASSES = new Set(['mb-0', 'mb-1', 'mb-2']);
const MUTED_CLASSES = new Set(['text-muted', 'text-secondary']);
const HEADING_ELEMENTS = new Set(['h4', 'h5', 'h6', 'strong']);
const DESCRIPTION_ELEMENTS = new Set(['p', 'small']);
const LEADING_ELEMENTS = new Set(['span', 'strong']);

function isText(node: TmplAstNode): node is TmplAstText | TmplAstBoundText {
  return node instanceof TmplAstText || node instanceof TmplAstBoundText;
}

function isBlankText(node: TmplAstNode): boolean {
  return node instanceof TmplAstText && node.value.trim() === '';
}

/** Elements without any bindings, references or directives; only `class` is allowed. */
function hasOnlyClasses(element: TmplAstElement, allowed: Set<string>): boolean {
  return (
    element.inputs.length === 0 &&
    element.outputs.length === 0 &&
    element.references.length === 0 &&
    element.attributes.every((attribute) => attribute.name === 'class') &&
    getStaticClassTokens(element).every((token) => allowed.has(token))
  );
}

function hasOnlyTextChildren(element: TmplAstElement): boolean {
  return element.children.every(isText);
}

function getSignificantChildren(element: TmplAstElement): TmplAstNode[] {
  return element.children.filter((child) => !isBlankText(child));
}

function getSource(node: TmplAstNode): string {
  return node.sourceSpan.start.file.content.slice(node.sourceSpan.start.offset, node.sourceSpan.end.offset).trim();
}

function isTrailingElement(node: TmplAstNode): node is TmplAstElement {
  return (
    node instanceof TmplAstElement &&
    hasOnlyTextChildren(node) &&
    (node.name === 'df-badge' ||
      node.name === 'small' ||
      (node.name === 'span' && getStaticClassTokens(node).includes('badge')))
  );
}

function isLeadingNode(node: TmplAstNode): boolean {
  return (
    isText(node) || (node instanceof TmplAstElement && LEADING_ELEMENTS.has(node.name) && hasOnlyTextChildren(node))
  );
}

function isHeading(node: TmplAstNode): node is TmplAstElement {
  return (
    node instanceof TmplAstElement &&
    HEADING_ELEMENTS.has(node.name) &&
    hasOnlyTextChildren(node) &&
    hasOnlyClasses(node, MARGIN_CLASSES)
  );
}

function isDescription(node: TmplAstNode): node is TmplAstElement {
  return (
    node instanceof TmplAstElement &&
    DESCRIPTION_ELEMENTS.has(node.name) &&
    hasOnlyTextChildren(node) &&
    hasOnlyClasses(node, new Set([...MARGIN_CLASSES, ...MUTED_CLASSES]))
  );
}

function isRow(node: TmplAstNode): node is TmplAstElement {
  return (
    node instanceof TmplAstElement &&
    node.name === 'div' &&
    hasOnlyClasses(node, ROW_CLASSES) &&
    getStaticClassTokens(node).includes('d-flex') &&
    getStaticClassTokens(node).includes('justify-content-between')
  );
}

function hasRowClasses(item: TmplAstElement): boolean {
  const tokens = getStaticClassTokens(item);
  return tokens.includes('d-flex') && tokens.includes('justify-content-between');
}

/** Rows with layout utilities or block-level text that were not converted need a manual rebuild. */
export function hasRichContent(item: TmplAstElement): boolean {
  return [item, ...getDescendantElements(item)].some(
    (element) =>
      /^(h[1-6]|p)$/.test(element.name) ||
      getStaticClassTokens(element).some((token) => LAYOUT_CLASS_PATTERN.test(token))
  );
}

function part(name: string, content: string): string {
  return `<df-list-group-item-${name}>${content}</df-list-group-item-${name}>`;
}

function renderTitle(heading: TmplAstElement, unwrap: boolean): string {
  const inner = getElementInnerSource(heading).trim();
  return part('title', unwrap ? inner : `<${heading.name}>${inner}</${heading.name}>`);
}

function renderDescription(description: TmplAstElement): string {
  return part('description', getElementInnerSource(description).trim());
}

function renderContent(children: string[]): string[] {
  return ['<df-list-group-item-content>', ...children.map((child) => `  ${child}`), '</df-list-group-item-content>'];
}

/**
 * Converts the three exact rich-row shapes (content + trailing, title + description, and both combined) to the
 * structured list group parts. Returns `null` for any other shape, so the row is left for the AI pass.
 */
export function migrateStructuredItem(
  item: TmplAstElement,
  kind: 'static' | 'button' | 'link'
): StructuredItemMigration | null {
  const unwrapHeading = kind !== 'static';
  const indent = getTemplateElementIndent(item);
  const itemTokens = getStaticClassTokens(item);
  const children = getSignificantChildren(item);
  const itemIsRow = hasRowClasses(item);
  const remainingItemTokens = itemTokens.filter((token) => !(itemIsRow && ROW_CLASSES.has(token)));
  if (remainingItemTokens.some((token) => LAYOUT_CLASS_PATTERN.test(token))) {
    return null;
  }

  const render = (lines: string[]): string => `\n${lines.map((line) => `${indent}  ${line}`).join('\n')}\n${indent}`;
  const result = (lines: string[], parts: StructuredPart[], removeRowClasses: boolean): StructuredItemMigration => ({
    innerSource: render(lines),
    removedClasses: removeRowClasses ? itemTokens.filter((token) => ROW_CLASSES.has(token)) : [],
    parts
  });

  // Pattern 1: item is the flex row, `leading` + trailing.
  if (itemIsRow) {
    const [leading, trailing] = children;
    if (children.length === 2 && isLeadingNode(leading) && isTrailingElement(trailing)) {
      return result(
        [part('content', getSource(leading)), part('trailing', getSource(trailing))],
        ['content', 'trailing'],
        true
      );
    }
    return null;
  }

  // Pattern 2: heading + description.
  if (children.length === 2 && isHeading(children[0]) && isDescription(children[1])) {
    return result(
      renderContent([renderTitle(children[0], unwrapHeading), renderDescription(children[1])]),
      ['content', 'title', 'description'],
      false
    );
  }

  // Pattern 3: flex row with heading + trailing, optionally followed by a description.
  const [row, description] = children;
  if (
    children.length > 0 &&
    children.length <= 2 &&
    isRow(row) &&
    (children.length === 1 || isDescription(description))
  ) {
    const rowChildren = getSignificantChildren(row);
    if (rowChildren.length === 2 && isHeading(rowChildren[0]) && isTrailingElement(rowChildren[1])) {
      const content = [renderTitle(rowChildren[0], unwrapHeading)];
      const parts: StructuredPart[] = ['content', 'title', 'trailing'];
      if (children.length === 2) {
        content.push(renderDescription(description as TmplAstElement));
        parts.push('description');
      }
      return result([...renderContent(content), part('trailing', getSource(rowChildren[1]))], parts, false);
    }
  }

  return null;
}
