import { BindingType, TmplAstBoundText, TmplAstElement, TmplAstNode, TmplAstText } from '@angular/compiler';
import { findTextAttribute, getStaticClassTokens, TemplateEdit } from '../../shared/template-edits';
import { removeTemplateTodo } from '../../shared/todo-comments';
import { StandaloneImportRequirement } from '../../shared/types';
import {
  BUTTON_DYNAMIC_VISUAL_CLASSES,
  getButtonVisualAttributes,
  getRemovableButtonVisualClasses,
  getStaticButtonVisual,
  hasIconOnlyButtonClasses
} from '../../shared/button-visual-classes';
import { DROPDOWN_IMPORTS } from './template-imports';
import { DropdownTemplateTodoContext, editDropdownTemplateTodos } from './template-todos';
import {
  editStaticClassTokens,
  getDropdownAttribute,
  insertStartTagAttributes,
  removeAttribute
} from './template-helpers';

function hasTemplateTextContent(node: TmplAstNode): boolean {
  if (node instanceof TmplAstText) {
    return node.value.trim() !== '';
  }

  if (node instanceof TmplAstBoundText) {
    return node.sourceSpan.toString().trim() !== '';
  }

  const nodeWithChildren = node as { children?: TmplAstNode[] };
  return nodeWithChildren.children?.some(hasTemplateTextContent) ?? false;
}

function hasIconOnlyAccessibleName(element: TmplAstElement): boolean {
  return (
    element.attributes.some(
      (attribute) =>
        ['aria-label', 'aria-labelledby', 'prefixAriaLabelledby'].includes(attribute.name) &&
        attribute.value.trim() !== ''
    ) ||
    element.inputs.some((input) => ['aria-label', 'aria-labelledby', 'prefixAriaLabelledby'].includes(input.name)) ||
    hasTemplateTextContent(element)
  );
}

function hasDynamicLegacyToggleClassBinding(element: TmplAstElement): boolean {
  return element.inputs.some(
    (input) => input.type === BindingType.Class && BUTTON_DYNAMIC_VISUAL_CLASSES.has(input.name)
  );
}

function hasGenericDynamicClassBinding(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'ngClass') ||
    element.inputs.some((input) => input.name === 'ngClass' || input.name === 'class')
  );
}

export function hasSplitPattern(toggle: TmplAstElement, _wrapper: TmplAstElement): boolean {
  return getStaticClassTokens(toggle).some((className) =>
    ['dropdown-toggle-split', 'df-dropdown-split'].includes(className)
  );
}

export function editToggle(
  toggle: TmplAstElement,
  referenceName: string,
  edits: TemplateEdit[]
): { todos: DropdownTemplateTodoContext; imports: StandaloneImportRequirement[] } {
  const todos: DropdownTemplateTodoContext = {};
  const toggleAttribute =
    getDropdownAttribute(toggle, 'ngbDropdownToggle') ?? getDropdownAttribute(toggle, 'dropdownToggle');
  const migratedButtonAttribute = findTextAttribute(toggle, 'dfButton');
  const classes = getStaticClassTokens(toggle);
  const visual = getStaticButtonVisual(classes);
  const attributes = [`[dfDropdownToggle]="${referenceName}"`];
  const resolvedButtonTodo = removeTemplateTodo(toggle, 'button.dropdown-pattern');

  if (resolvedButtonTodo) {
    edits.push(resolvedButtonTodo);
  }

  if (toggleAttribute) {
    edits.push(removeAttribute(toggleAttribute));
  }
  if (migratedButtonAttribute) {
    edits.push(removeAttribute(migratedButtonAttribute));
  }

  if (visual) {
    attributes.push(...getButtonVisualAttributes(visual, { includeIconOnly: true }));
    editStaticClassTokens(toggle, new Set([...getRemovableButtonVisualClasses(visual), 'dropdown-toggle']), edits);
  } else {
    editStaticClassTokens(toggle, new Set(['dropdown-toggle']), edits);
  }

  if (classes.includes('btn-link')) {
    todos.btnLinkToggle = true;
  }
  if (
    hasDynamicLegacyToggleClassBinding(toggle) ||
    (classes.includes('btn') && hasGenericDynamicClassBinding(toggle))
  ) {
    todos.dynamicToggleClass = true;
  }
  if (hasIconOnlyButtonClasses(classes) && !hasIconOnlyAccessibleName(toggle)) {
    todos.iconOnlyMissingAccessibleName = true;
  }

  insertStartTagAttributes(toggle, attributes, edits);
  editDropdownTemplateTodos(toggle, edits, todos);

  return { todos, imports: [DROPDOWN_IMPORTS.toggle] };
}
