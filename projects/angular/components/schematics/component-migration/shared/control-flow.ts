import { TmplAstElement, TmplAstForLoopBlock, TmplAstNode, TmplAstText } from '@angular/compiler';

export function isWhitespaceTextNode(node: TmplAstNode): boolean {
  return node instanceof TmplAstText && node.value.trim() === '';
}

/** Returns every child collection exposed by an Angular template AST node. */
export function getNodeChildCollections(node: TmplAstNode): TmplAstNode[][] {
  const collections: TmplAstNode[][] = [];
  const nodeWithChildren = node as { children?: TmplAstNode[] };
  if (nodeWithChildren.children) {
    collections.push(nodeWithChildren.children);
  }

  const nodeWithBranches = node as { branches?: Array<{ children: TmplAstNode[] }> };
  for (const branch of nodeWithBranches.branches ?? []) {
    collections.push(branch.children);
  }

  const nodeWithCases = node as { cases?: Array<{ children: TmplAstNode[] }> };
  for (const switchCase of nodeWithCases.cases ?? []) {
    collections.push(switchCase.children);
  }

  const nodeWithGroups = node as { groups?: Array<{ children: TmplAstNode[] }> };
  for (const group of nodeWithGroups.groups ?? []) {
    collections.push(group.children);
  }

  const nodeWithEmpty = node as { empty?: { children: TmplAstNode[] } | null };
  if (nodeWithEmpty.empty) {
    collections.push(nodeWithEmpty.empty.children);
  }

  const nodeWithDeferredBlocks = node as {
    placeholder?: { children: TmplAstNode[] } | null;
    loading?: { children: TmplAstNode[] } | null;
    error?: { children: TmplAstNode[] } | null;
  };
  for (const deferredBlock of [
    nodeWithDeferredBlocks.placeholder,
    nodeWithDeferredBlocks.loading,
    nodeWithDeferredBlocks.error
  ]) {
    if (deferredBlock) {
      collections.push(deferredBlock.children);
    }
  }

  return collections;
}

export function getSignificantChildren(children: TmplAstNode[]): TmplAstNode[] {
  return children.filter((child) => !isWhitespaceTextNode(child));
}

function getControlFlowBranches(node: TmplAstNode): Array<{ children: TmplAstNode[] }> {
  return (node as { branches?: Array<{ children: TmplAstNode[] }> }).branches ?? [];
}

function getForLoopChildren(node: TmplAstNode): TmplAstNode[][] {
  if (!(node instanceof TmplAstForLoopBlock)) {
    return [];
  }

  const children = [node.children];
  if (node.empty) {
    children.push(node.empty.children);
  }
  return children;
}

export interface FlattenedElement {
  element: TmplAstElement;
  canRelocateDropdown: boolean;
}

export interface FlattenedControlFlowResult {
  elements: FlattenedElement[];
  unsupported: boolean;
}

/**
 * Recursively flattens `nodes` in document order, looking through `ng-container` wrappers and
 * simple `@if`/`@switch` branches and `@for` bodies (including `@empty` content) to collect the
 * plain elements found inside. `canRelocateDropdown` is threaded through unchanged for direct
 * children, but becomes `false` for anything found inside a control-flow branch or loop body,
 * since moving markup across a control-flow boundary would change what's rendered.
 *
 * Any other node type (raw text with content, `@defer`, `ng-template`, etc.) sets `unsupported` on
 * the result but does not stop the traversal, so callers can inspect what child elements *were*
 * found alongside the failure.
 */
export function flattenControlFlowChildren(
  nodes: TmplAstNode[],
  result: FlattenedControlFlowResult = { elements: [], unsupported: false },
  canRelocateDropdown = true
): FlattenedControlFlowResult {
  for (const node of nodes) {
    if (isWhitespaceTextNode(node)) {
      continue;
    }

    if (node instanceof TmplAstElement) {
      if (node.name === 'ng-container') {
        flattenControlFlowChildren(node.children, result, canRelocateDropdown);
      } else {
        result.elements.push({ element: node, canRelocateDropdown });
      }
      continue;
    }

    const branches = getControlFlowBranches(node);
    if (branches.length > 0) {
      for (const branch of branches) {
        flattenControlFlowChildren(branch.children, result, false);
      }
      continue;
    }

    const forLoopChildren = getForLoopChildren(node);
    if (forLoopChildren.length > 0) {
      for (const children of forLoopChildren) {
        flattenControlFlowChildren(children, result, false);
      }
      continue;
    }

    result.unsupported = true;
  }

  return result;
}
