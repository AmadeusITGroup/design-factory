import * as ts from 'typescript';
import { getImportOfIdentifier, Import } from '../../utils/typescript/imports';

export const LEGACY_POPOVER_MODULES = new Set(['@ng-bootstrap/ng-bootstrap/popover', '@ng-bootstrap/ng-bootstrap']);

const QUERY_NAMES = new Set([
  'ViewChild',
  'ViewChildren',
  'ContentChild',
  'ContentChildren',
  'viewChild',
  'viewChildren',
  'contentChild',
  'contentChildren'
]);

export function getLegacyPopoverImport(node: ts.Identifier, typeChecker: ts.TypeChecker): Import | null {
  const importData = getImportOfIdentifier(node, typeChecker);
  return importData?.symbolName === 'NgbPopover' && LEGACY_POPOVER_MODULES.has(importData.moduleName)
    ? importData
    : null;
}

function isLegacyPopoverIdentifier(node: ts.Identifier, typeChecker: ts.TypeChecker): boolean {
  return getLegacyPopoverImport(node, typeChecker) !== null;
}

export function getQueryName(call: ts.CallExpression): string {
  const expression = call.expression;
  if (ts.isIdentifier(expression)) {
    return expression.text;
  }
  if (!ts.isPropertyAccessExpression(expression)) {
    return '';
  }
  return expression.name.text === 'required' && ts.isIdentifier(expression.expression)
    ? expression.expression.text
    : expression.name.text;
}

function getPopoverQueryLocator(call: ts.CallExpression): ts.Identifier | null {
  if (!QUERY_NAMES.has(getQueryName(call))) {
    return null;
  }
  const locator = call.arguments[0];
  if (!locator) {
    return null;
  }
  if (ts.isIdentifier(locator)) {
    return locator;
  }
  return ts.isPropertyAccessExpression(locator) && ts.isIdentifier(locator.name) ? locator.name : null;
}

export function isPopoverQueryLocator(node: ts.Identifier): boolean {
  const argument = ts.isPropertyAccessExpression(node.parent) && node.parent.name === node ? node.parent : node;
  const call = argument.parent;
  return ts.isCallExpression(call) && call.arguments[0] === argument && getPopoverQueryLocator(call) !== null;
}

export function isLegacyPopoverQuery(call: ts.CallExpression, typeChecker: ts.TypeChecker): boolean {
  const locator = getPopoverQueryLocator(call);
  return !!locator && isLegacyPopoverIdentifier(locator, typeChecker);
}
