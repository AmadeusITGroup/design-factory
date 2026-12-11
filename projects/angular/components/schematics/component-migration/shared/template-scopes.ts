import {
  TmplAstDeferredBlock,
  TmplAstDeferredBlockError,
  TmplAstDeferredBlockLoading,
  TmplAstDeferredBlockPlaceholder,
  TmplAstForLoopBlock,
  TmplAstForLoopBlockEmpty,
  TmplAstIfBlock,
  TmplAstIfBlockBranch,
  TmplAstNode,
  TmplAstSwitchBlock,
  TmplAstSwitchBlockCase,
  TmplAstTemplate,
  parseTemplate
} from '@angular/compiler';
import { visitTemplateNodes } from './template-edits';

export type TemplateViewBoundary =
  | TmplAstTemplate
  | TmplAstIfBlockBranch
  | TmplAstForLoopBlock
  | TmplAstForLoopBlockEmpty
  | TmplAstSwitchBlockCase
  | TmplAstDeferredBlock
  | TmplAstDeferredBlockPlaceholder
  | TmplAstDeferredBlockLoading
  | TmplAstDeferredBlockError;

export interface TemplateScopeSpan {
  start: number;
  end: number;
}

type NodeWithSourceSpan = {
  sourceSpan: {
    start: { offset: number };
    end: { offset: number };
  };
};

export function encloses(outer: NodeWithSourceSpan, inner: NodeWithSourceSpan): boolean {
  return (
    outer.sourceSpan.start.offset <= inner.sourceSpan.start.offset &&
    outer.sourceSpan.end.offset >= inner.sourceSpan.end.offset
  );
}

export interface ParsedTemplate {
  template: string;
  nodes: TmplAstNode[];
  boundaries: TemplateViewBoundary[];
}

export function parseScopedTemplate(template: string): ParsedTemplate {
  const parsed = parseTemplate(template, 'component-template.html', {
    preserveWhitespaces: true,
    preserveLineEndings: true
  });
  const nodes = parsed.nodes;
  return { template, nodes, boundaries: getTemplateViewBoundaries(nodes) };
}

export function getTemplateViewSpan(node: NodeWithSourceSpan): TemplateScopeSpan {
  return {
    start: node.sourceSpan.start.offset,
    end: node.sourceSpan.end.offset
  };
}

function getTemplateViewBoundaries(nodes: TmplAstNode[]): TemplateViewBoundary[] {
  const boundaries: TemplateViewBoundary[] = [];

  visitTemplateNodes(nodes, (node) => {
    if (
      node instanceof TmplAstTemplate ||
      node instanceof TmplAstForLoopBlock ||
      node instanceof TmplAstDeferredBlock
    ) {
      boundaries.push(node);
    }
    if (node instanceof TmplAstIfBlock) {
      boundaries.push(...node.branches);
    }
    if (node instanceof TmplAstForLoopBlock && node.empty) {
      boundaries.push(node.empty);
    }
    if (node instanceof TmplAstSwitchBlock) {
      boundaries.push(...node.groups.flatMap((group) => group.cases));
    }
    if (node instanceof TmplAstDeferredBlock) {
      if (node.placeholder) {
        boundaries.push(node.placeholder);
      }
      if (node.loading) {
        boundaries.push(node.loading);
      }
      if (node.error) {
        boundaries.push(node.error);
      }
    }
  });

  return boundaries;
}

export function getEnclosingTemplateViewScope(
  node: NodeWithSourceSpan,
  boundaries: TemplateViewBoundary[],
  templateLength: number
): TemplateScopeSpan {
  const enclosingBoundary = boundaries
    .filter((boundary) => boundary !== node && encloses(boundary, node))
    .sort(
      (left, right) =>
        left.sourceSpan.end.offset -
        left.sourceSpan.start.offset -
        (right.sourceSpan.end.offset - right.sourceSpan.start.offset)
    )[0];

  return enclosingBoundary ? getTemplateViewSpan(enclosingBoundary) : { start: 0, end: templateLength };
}

export function isTemplatePositionInScope(scope: TemplateScopeSpan, position: number): boolean {
  return scope.start <= position && position < scope.end;
}
