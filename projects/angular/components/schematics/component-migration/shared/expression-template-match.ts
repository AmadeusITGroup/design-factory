import { AST, ASTWithSource } from '@angular/compiler';
import { unparse, unparseWithReplacement } from './unparser';

/**
 * Matches a set of Angular expression ASTs against each other, treating a per-item "hole"
 * value as the only allowed point of variation. This lets the radio migration accept any
 * `(click)` / `(change)` handler shape (assignment, multi-argument call, member chain, ternary,
 * template literal, etc.) as long as the handler is repeated verbatim across every item in the
 * group except for the value that identifies that item.
 */

export interface ExpressionTemplateMatch {
  /** The shared expression with the hole substituted by `$event`, ready to render as a handler. */
  renderedWithEvent: string;
}

/**
 * Returns the AST children of an expression node. Angular's expression AST is made up of
 * enumerable fields containing AST nodes or arrays of AST nodes, so this avoids duplicating the
 * compiler's complete node hierarchy here.
 */
function getChildExpressions(ast: AST): AST[] {
  const children: AST[] = [];
  for (const value of Object.values(ast as unknown as Record<string, unknown>)) {
    if (value instanceof AST) {
      children.push(value);
    } else if (Array.isArray(value)) {
      children.push(...value.filter((item): item is AST => item instanceof AST));
    }
  }
  return children;
}

function getMatchingNodes(ast: AST, holeValue: string): AST[] {
  const matches: AST[] = [];
  const visit = (node: AST) => {
    if (unparse(node) === holeValue) {
      matches.push(node);
    }
    for (const child of getChildExpressions(node)) {
      visit(child);
    }
  };
  visit(ast);
  return matches;
}

function unwrap(ast: AST | ASTWithSource): AST {
  return ast instanceof ASTWithSource ? ast.ast : ast;
}

function toTemplate(expression: AST, holeValue: string): string | null {
  const matches = getMatchingNodes(expression, holeValue);
  if (matches.length !== 1) {
    return null;
  }
  return unparseWithReplacement(expression, matches[0], '$event');
}

/**
 * Returns a match when every handler AST is identical once `holeValues[i]` is substituted
 * out, i.e. the expressions are the same template repeated per item with only the value varying.
 * Matching is syntax-aware: an identifier hole cannot match text inside a string literal, while a
 * complete literal hole can still match the corresponding literal AST node.
 */
export function matchExpressionTemplate(
  handlers: Array<AST | ASTWithSource>,
  holeValues: string[]
): ExpressionTemplateMatch | null {
  if (handlers.length === 0 || handlers.length !== holeValues.length) {
    return null;
  }

  const [firstHandler] = handlers;
  const [firstHoleValue] = holeValues;
  if (firstHandler === undefined || firstHoleValue === undefined) {
    return null;
  }

  const template = toTemplate(unwrap(firstHandler), firstHoleValue);
  if (!template) {
    return null;
  }

  for (let index = 1; index < handlers.length; index++) {
    const handler = handlers[index];
    const holeValue = holeValues[index];
    if (handler === undefined || holeValue === undefined) {
      return null;
    }
    if (toTemplate(unwrap(handler), holeValue) !== template) {
      return null;
    }
  }

  return { renderedWithEvent: template };
}
