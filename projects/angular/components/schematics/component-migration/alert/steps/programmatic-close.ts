import * as ts from 'typescript';
import { editSourceTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

function isCloseSubscribeCall(node: ts.Node): boolean {
  if (!ts.isCallExpression(node) || !ts.isPropertyAccessExpression(node.expression)) {
    return false;
  }

  const closeCall = node.expression.expression;
  return (
    node.expression.name.text === 'subscribe' &&
    ts.isCallExpression(closeCall) &&
    ts.isPropertyAccessExpression(closeCall.expression) &&
    closeCall.expression.name.text === 'close'
  );
}

function findStatement(node: ts.Node): ts.Statement {
  let current = node;
  while (current.parent && !ts.isStatement(current)) {
    current = current.parent;
  }

  return current as ts.Statement;
}

export function editProgrammaticCloseTodos(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const hasAlertTemplate = [...context.templatesByComponent.values()].some((templates) =>
    templates.some((template) => template.includes('<ngb-alert') || template.includes('<df-alert'))
  );

  if (!hasAlertTemplate) {
    return edits;
  }

  const visitNode = (node: ts.Node) => {
    if (isCloseSubscribeCall(node)) {
      const edit = editSourceTodo(context.sourceFile, findStatement(node), {
        code: 'alert.programmatic-close',
        message: 'close() now returns a Promise. Migrate this legacy Observable close handling manually.'
      });
      if (edit) {
        edits.push(edit);
      }
    }

    ts.forEachChild(node, visitNode);
  };

  visitNode(context.sourceFile);
  return edits;
}
