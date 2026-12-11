import { TmplAstElement, TmplAstNode } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import {
  findBoundAttribute,
  findTextAttribute,
  getStaticClassTokens,
  hasDynamicClassBinding,
  TemplateEdit
} from '../../shared/template-edits';

function hasCollapsibleDescendant(element: TmplAstElement): boolean {
  const visitNode = (node: TmplAstNode): boolean => {
    if (!(node instanceof TmplAstElement)) {
      return false;
    }

    const classes = getStaticClassTokens(node);
    if (
      findTextAttribute(node, 'ngbCollapse') ||
      findBoundAttribute(node, 'ngbCollapse') ||
      classes.includes('df-alert-collapse-main-text') ||
      classes.includes('df-alert-collapsed-text')
    ) {
      return true;
    }

    return node.children.some(visitNode);
  };

  return element.children.some(visitNode);
}

function hasDynamicLegacyClassBinding(element: TmplAstElement): boolean {
  const legacyClassNames = new Set([
    'df-alert-sm',
    'df-alert-lg',
    'df-page-alert',
    'df-card-alert',
    'df-superheader',
    'df-alert-collapse-main-text',
    'df-alert-collapsed-text'
  ]);

  return element.inputs.some((input) => legacyClassNames.has(input.name));
}

function hasPageLevelAlertClass(element: TmplAstElement): boolean {
  return (
    getStaticClassTokens(element).includes('df-page-alert') ||
    element.inputs.some((input) => input.name === 'df-page-alert')
  );
}

export function editAlertTemplateTodos(element: TmplAstElement, edits: TemplateEdit[]) {
  const todos: MigrationTodo[] = [
    {
      code: 'alert.review',
      message: 'This alert was migrated automatically. Verify behavior and visual appearance.'
    }
  ];

  if (hasDynamicClassBinding(element)) {
    todos.push({
      code: 'alert.dynamic-class',
      message: 'Dynamic alert classes were not migrated. Check whether they still target legacy alert classes.'
    });
  }

  if (hasDynamicLegacyClassBinding(element)) {
    todos.push({
      code: 'alert.dynamic-legacy-class',
      message: 'Dynamic legacy alert class binding was not migrated. Convert it to size or appearance input logic.'
    });
  }

  if (hasPageLevelAlertClass(element)) {
    todos.push({
      code: 'alert.page-level-layout',
      marker: 'human',
      message:
        'Legacy df-page-alert fixed positioning was not migrated. Move this banner into the page layout alert slot or add app-owned positioning below the top navigation.'
    });
  }

  if (findBoundAttribute(element, 'type')) {
    todos.push({
      code: 'alert.dynamic-type',
      message: 'Dynamic alert type was preserved. Verify it only produces df-alert supported types.'
    });
  }

  if (hasCollapsibleDescendant(element)) {
    todos.push({
      code: 'alert.collapsible-pattern',
      message: 'Legacy collapsible alert markup was not migrated. Convert it to expandable alert structure manually.'
    });
  }

  editTemplateTodos(element, todos, edits);
}
