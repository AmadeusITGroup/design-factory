import {
  parseTemplate,
  TmplAstBoundAttribute,
  TmplAstBoundEvent,
  TmplAstBoundText,
  TmplAstElement,
  TmplAstLetDeclaration,
  TmplAstNode,
  TmplAstReference,
  TmplAstTemplate,
  TmplAstText,
  TmplAstTextAttribute
} from '@angular/compiler';
import { getNodeChildCollections } from '../../shared/control-flow';
import { visitTemplateNodes } from '../../shared/template-edits';
import { MigrationTodo } from '../../shared/todo-comments';

type ParseSourceSpan = TmplAstNode['sourceSpan'];
export type SourceAttribute = TmplAstTextAttribute | TmplAstBoundAttribute | TmplAstBoundEvent | TmplAstReference;

export interface RenderedAttribute {
  start: number;
  text: string;
}

export interface TemplateElementInfo {
  element: TmplAstElement;
  ancestors: TmplAstElement[];
  /** Child collections of the embedded views (templates and blocks) that contain the element. */
  scopes: TmplAstNode[][];
  /** The element, or the template created by a structural directive on it. */
  outerNode: TmplAstNode;
  /** The collection that contains `outerNode`. */
  siblings: TmplAstNode[];
}

export interface ParsedTemplate {
  nodes: TmplAstNode[];
  elements: TemplateElementInfo[];
}

export function parseTabsetTemplate(template: string): ParsedTemplate {
  const { nodes } = parseTemplate(template, 'component-template.html', {
    preserveWhitespaces: true,
    preserveLineEndings: true
  });
  const elements: TemplateElementInfo[] = [];
  collectElements(nodes, [], [], elements);
  return { nodes, elements };
}

function collectElements(
  nodes: TmplAstNode[],
  ancestors: TmplAstElement[],
  scopes: TmplAstNode[][],
  elements: TemplateElementInfo[],
  structuralTemplate?: { template: TmplAstTemplate; siblings: TmplAstNode[] }
) {
  for (const node of nodes) {
    if (node instanceof TmplAstElement) {
      const isStructuralHost =
        !!structuralTemplate && structuralTemplate.template.sourceSpan.start.offset === node.sourceSpan.start.offset;
      elements.push({
        element: node,
        ancestors,
        scopes,
        outerNode: isStructuralHost ? structuralTemplate.template : node,
        siblings: isStructuralHost ? structuralTemplate.siblings : nodes
      });
      collectElements(node.children, [...ancestors, node], scopes, elements);
    } else if (node instanceof TmplAstTemplate) {
      collectElements(node.children, ancestors, [...scopes, node.children], elements, {
        template: node,
        siblings: nodes
      });
    } else {
      for (const children of getNodeChildCollections(node)) {
        collectElements(children, ancestors, [...scopes, children], elements);
      }
    }
  }
}

export function getSpanText(span: ParseSourceSpan): string {
  return span.start.file.content.slice(span.start.offset, span.end.offset);
}

export function getSourceText(attribute: SourceAttribute): string {
  return getSpanText(attribute.sourceSpan);
}

export function getBoundValueText(input: TmplAstBoundAttribute): string {
  return input.valueSpan ? getSpanText(input.valueSpan) : '';
}

export function getEventHandlerText(output: TmplAstBoundEvent): string {
  return getSpanText(output.handlerSpan);
}

export function renameAttributeSource(source: string, oldName: string, newName: string): string {
  const index = source.indexOf(oldName);
  return index === -1 ? source : `${source.slice(0, index)}${newName}${source.slice(index + oldName.length)}`;
}

export function renderAttributes(attributes: RenderedAttribute[]): string {
  return attributes
    .sort((a, b) => a.start - b.start)
    .map((attribute) => attribute.text)
    .filter(Boolean)
    .join(' ');
}

export function renderStartTag(name: string, attributes: RenderedAttribute[], selfClosing = false): string {
  const renderedAttributes = renderAttributes(attributes);
  return `<${name}${renderedAttributes ? ` ${renderedAttributes}` : ''}${selfClosing ? ' />' : '>'}`;
}

export function getLineIndent(content: string, offset: number): string {
  const lineStart = content.lastIndexOf('\n', offset - 1) + 1;
  const prefix = content.slice(lineStart, offset);
  return /^\s*$/.test(prefix) ? prefix : '';
}

/**
 * Returns the `i18n-<attribute>` markers of a start tag. Angular's parser removes them from the AST,
 * so they would be lost when the start tag is re-rendered.
 */
export function getI18nAttributeMarkers(element: TmplAstElement, names?: string[]): RenderedAttribute[] {
  const startTag = getSpanText(element.startSourceSpan);
  const pattern = /\si18n-([\w:-]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'))?(?=\s|\/?>)/g;
  return [...startTag.matchAll(pattern)]
    .filter((match) => !names || names.includes(match[1]))
    .map((match) => ({ start: element.startSourceSpan.start.offset + match.index + 1, text: match[0].trim() }));
}

/** Returns the source of a structural directive (`*ngFor="..."`) written on the element, if any. */
export function getStructuralDirectiveSource(info: TemplateElementInfo): string | null {
  if (!(info.outerNode instanceof TmplAstTemplate)) {
    return null;
  }
  const startTag = getSpanText(info.element.startSourceSpan);
  return /\*[\w.-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?/.exec(startTag)?.[0] ?? null;
}

/**
 * Quotes template source in a TODO message, keeping it on one line and inside the HTML comment.
 * No backtick delimiters: they would end inline `template` literals.
 */
export function quoteSource(source: string): string {
  return source.replace(/\s+/g, ' ').trim().replace(/-->/g, '-- >');
}

/** Adds a TODO, merging its message into an existing TODO with the same code. */
export function addTodo(todos: MigrationTodo[], todo: MigrationTodo) {
  const existing = todos.find((candidate) => candidate.code === todo.code);
  if (!existing) {
    todos.push({ ...todo });
  } else if (!existing.message.includes(todo.message)) {
    existing.message = `${existing.message} ${todo.message}`;
  }
}

/** Collects the source of template expressions: bindings, event handlers, interpolations and block parameters. */
export function getExpressionSources(nodes: TmplAstNode[], skipInput: (input: TmplAstBoundAttribute) => boolean) {
  const sources: string[] = [];
  const addBlockHeader = (block: { startSourceSpan?: ParseSourceSpan }) => {
    if (block.startSourceSpan) {
      sources.push(getSpanText(block.startSourceSpan));
    }
  };

  visitTemplateNodes(nodes, (node) => {
    if (node instanceof TmplAstElement || node instanceof TmplAstTemplate) {
      const inputs = node instanceof TmplAstTemplate ? [...node.inputs, ...node.templateAttrs] : node.inputs;
      for (const input of inputs) {
        if (input instanceof TmplAstBoundAttribute && !skipInput(input)) {
          sources.push(getBoundValueText(input));
        }
      }
      sources.push(...node.outputs.map(getEventHandlerText));
    } else if (node instanceof TmplAstBoundText) {
      sources.push(getSpanText(node.sourceSpan));
    } else if (node instanceof TmplAstLetDeclaration) {
      sources.push(getSpanText(node.valueSpan));
    } else if (!(node instanceof TmplAstText)) {
      addBlockHeader(node as { startSourceSpan?: ParseSourceSpan });
      const blockWithBranches = node as { branches?: { startSourceSpan?: ParseSourceSpan }[] };
      const blockWithCases = node as { cases?: { startSourceSpan?: ParseSourceSpan }[] };
      [...(blockWithBranches.branches ?? []), ...(blockWithCases.cases ?? [])].forEach(addBlockHeader);
    }
  });

  return sources;
}

export function usesIdentifier(sources: string[], name: string): boolean {
  const pattern = new RegExp(`(?<![\\w$.])${name.replace(/\$/g, '\\$')}(?![\\w$])`);
  return sources.some((source) => pattern.test(source));
}
