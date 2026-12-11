import * as ts from 'typescript';
import { editSourceTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const METHOD_RENAMES = new Map([
  ['show', 'open'],
  ['hide', 'close']
]);
/** Methods that keep working on `DfToast` after the method renames. */
const COMPATIBLE_METHODS = new Set(['open', 'close']);
const TOAST_TYPE_NAMES = new Set(['NgbToast', 'DfToast']);
const QUERY_NAMES = new Set(['viewChild', 'ViewChild']);

function getTemplateReferenceNames(templates: string[]): Set<string> {
  const names = new Set<string>();
  for (const template of templates) {
    for (const match of template.matchAll(/<(?:ngb|df)-toast\b[^>]*>/g)) {
      for (const reference of match[0].matchAll(/\s#([A-Za-z_$][\w$]*)/g)) {
        names.add(reference[1]);
      }
    }
  }
  return names;
}

function getQueryCall(expression: ts.Expression | undefined): ts.CallExpression | null {
  if (!expression || !ts.isCallExpression(expression)) {
    return null;
  }

  const callee = expression.expression;
  const name = ts.isIdentifier(callee)
    ? callee.text
    : ts.isPropertyAccessExpression(callee) && ts.isIdentifier(callee.expression)
      ? callee.expression.text
      : null;
  return name && QUERY_NAMES.has(name) ? expression : null;
}

function queriesToast(call: ts.CallExpression, referenceNames: Set<string>): boolean {
  const locator = call.arguments[0];
  if (!locator) {
    return false;
  }
  if (ts.isStringLiteralLike(locator)) {
    return referenceNames.has(locator.text);
  }
  return ts.isIdentifier(locator) && TOAST_TYPE_NAMES.has(locator.text);
}

/** Finds `toast = viewChild('ref')` signal queries and `@ViewChild('ref') toast` decorator queries. */
function getToastQueryFields(component: ts.ClassDeclaration, referenceNames: Set<string>) {
  const signalFields = new Set<string>();
  const decoratorFields = new Set<string>();

  for (const member of component.members) {
    if (!ts.isPropertyDeclaration(member) || !ts.isIdentifier(member.name)) {
      continue;
    }

    const signalQuery = getQueryCall(member.initializer);
    if (signalQuery && queriesToast(signalQuery, referenceNames)) {
      signalFields.add(member.name.text);
    }

    for (const decorator of ts.getDecorators(member) ?? []) {
      const decoratorQuery = getQueryCall(decorator.expression);
      if (decoratorQuery && queriesToast(decoratorQuery, referenceNames)) {
        decoratorFields.add(member.name.text);
      }
    }
  }

  return { signalFields, decoratorFields };
}

function isThisMember(expression: ts.Expression, names: Set<string>): boolean {
  return (
    ts.isPropertyAccessExpression(expression) &&
    expression.expression.kind === ts.SyntaxKind.ThisKeyword &&
    names.has(expression.name.text)
  );
}

function isToastInstance(expression: ts.Expression, fields: ReturnType<typeof getToastQueryFields>): boolean {
  const target = ts.isNonNullExpression(expression) ? expression.expression : expression;
  if (ts.isCallExpression(target) && target.arguments.length === 0) {
    return isThisMember(target.expression, fields.signalFields);
  }
  return isThisMember(target, fields.decoratorFields);
}

function findStatement(node: ts.Node): ts.Node {
  let current = node;
  while (current.parent && !ts.isStatement(current)) {
    current = current.parent;
  }
  return current;
}

export function editToastProgrammaticApi(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];

  for (const [component, templates] of context.templatesByComponent) {
    const fields = getToastQueryFields(component, getTemplateReferenceNames(templates));
    if (fields.signalFields.size === 0 && fields.decoratorFields.size === 0) {
      continue;
    }

    const todoStatements = new Set<ts.Node>();
    const visitNode = (node: ts.Node) => {
      if (ts.isPropertyAccessExpression(node) && isToastInstance(node.expression, fields)) {
        const member = node.name.text;
        const renamed = METHOD_RENAMES.get(member);
        const isCall = ts.isCallExpression(node.parent) && node.parent.expression === node;
        // Legacy show()/hide() returned an Observable; only rename calls whose result is not used.
        const isUnusedCall =
          isCall &&
          (ts.isExpressionStatement(node.parent.parent) ||
            (ts.isArrowFunction(node.parent.parent) && node.parent.parent.body === node.parent));
        // `shown` is now an OutputEmitterRef: it supports subscribe() but no RxJS operators.
        const isShownSubscribe =
          member === 'shown' && ts.isPropertyAccessExpression(node.parent) && node.parent.name.text === 'subscribe';
        if (renamed && isUnusedCall) {
          edits.push({ start: node.name.getStart(context.sourceFile), end: node.name.getEnd(), text: renamed });
        } else if (!(COMPATIBLE_METHODS.has(member) && isCall) && !isShownSubscribe) {
          todoStatements.add(findStatement(node));
        }
      }
      ts.forEachChild(node, visitNode);
    };
    visitNode(component);

    for (const statement of todoStatements) {
      const edit = editSourceTodo(context.sourceFile, statement, {
        code: 'toast.programmatic-api',
        message:
          'Legacy NgbToast member use was not migrated. DfToast exposes open()/close() promises and shown/closed outputs without RxJS operators.'
      });
      if (edit) {
        edits.push(edit);
      }
    }
  }

  return edits;
}
