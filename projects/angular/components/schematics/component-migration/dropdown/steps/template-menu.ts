import { TmplAstElement, TmplAstNode, TmplAstText } from '@angular/compiler';
import { findBoundAttribute, findTextAttribute, getStaticClassTokens, TemplateEdit } from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';
import { DROPDOWN_IMPORTS } from './template-imports';
import { editDropdownItem, isSeparatorContent } from './template-items';
import { DropdownTemplateTodoContext } from './template-todos';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  getDescendantElements,
  getDropdownAttribute,
  hasAttributeOrInput,
  hasNgbDropdownItem,
  insertStartTagAttributes,
  removeAttribute
} from './template-helpers';

const MENU_STANDARD_CLASSES = new Set([
  'dropdown-menu',
  'dropdown-menu-right',
  'dropdown-menu-end',
  'dropdown-menu-left',
  'dropdown-menu-start',
  'df-dropdown-menu-sm',
  'df-dropdown-menu-lg',
  'dropdown-menu-sm',
  'dropdown-menu-lg'
]);

export function getMenuSize(menu: TmplAstElement): 'sm' | 'lg' | null {
  const classes = getStaticClassTokens(menu);
  const hasSmall = classes.includes('df-dropdown-menu-sm') || classes.includes('dropdown-menu-sm');
  const hasLarge = classes.includes('df-dropdown-menu-lg') || classes.includes('dropdown-menu-lg');
  if (hasSmall === hasLarge) {
    return null;
  }
  return hasSmall ? 'sm' : 'lg';
}

export function getMenuClassPlacement(menu: TmplAstElement): string | null {
  const classes = getStaticClassTokens(menu);
  if (classes.includes('dropdown-menu-right') || classes.includes('dropdown-menu-end')) {
    return 'bottom-end bottom-start top-end top-start';
  }
  return null;
}

function isRichMenuElement(element: TmplAstElement): boolean {
  return (
    !hasNgbDropdownItem(element) &&
    !isSeparatorContent(element) &&
    element.name !== 'ng-container' &&
    element.name !== 'ng-template'
  );
}

function hasRichMenuElement(children: TmplAstNode[]): boolean {
  return children.some((child) => {
    if (!(child instanceof TmplAstElement)) {
      return false;
    }
    if (child.name === 'ng-container' || child.name === 'ng-template') {
      return hasRichMenuElement(child.children);
    }
    return isRichMenuElement(child);
  });
}

export function hasRichMenuContent(menu: TmplAstElement): boolean {
  return hasRichMenuElement(menu.children);
}

function isEmptyMenuNode(node: TmplAstNode): boolean {
  if (node instanceof TmplAstText) {
    return node.value.trim() === '';
  }
  if (node instanceof TmplAstElement) {
    return node.children.every(isEmptyMenuNode);
  }
  return false;
}

export function hasEmptyMenuContent(menu: TmplAstElement): boolean {
  return menu.children.every(isEmptyMenuNode);
}

export function hasDatepickerMenuContent(menu: TmplAstElement): boolean {
  return getDescendantElements(menu).some(
    (element) =>
      element.name === 'ngb-datepicker' ||
      hasAttributeOrInput(element, 'ngbDatepicker') ||
      element.references.some((reference) => reference.value === 'ngbDatepicker')
  );
}

export function getMenuTodoContext(menu: TmplAstElement): DropdownTemplateTodoContext {
  const remainingClasses = getStaticClassTokens(menu).filter((className) => !MENU_STANDARD_CLASSES.has(className));
  return {
    customMenuClasses: remainingClasses.length > 0,
    richMenu: hasRichMenuContent(menu)
  };
}

export function editMenu(
  menu: TmplAstElement,
  referenceName: string,
  movedWrapperAttributes: string[],
  edits: TemplateEdit[]
): { todos: DropdownTemplateTodoContext; imports: StandaloneImportRequirement[] } {
  const todos: DropdownTemplateTodoContext = {};
  const imports: StandaloneImportRequirement[] = [DROPDOWN_IMPORTS.dropdown];
  const menuAttribute = getDropdownAttribute(menu, 'ngbDropdownMenu');
  const ariaLabelledby = findTextAttribute(menu, 'aria-labelledby') ?? findBoundAttribute(menu, 'aria-labelledby');

  editStartTagName(menu, 'df-dropdown', edits);
  editEndTagName(menu, 'df-dropdown', edits);
  if (menuAttribute) {
    edits.push(removeAttribute(menuAttribute));
  }
  if (ariaLabelledby) {
    edits.push(removeAttribute(ariaLabelledby));
  }
  editStaticClassTokens(menu, MENU_STANDARD_CLASSES, edits);
  insertStartTagAttributes(menu, [`#${referenceName}`, ...movedWrapperAttributes], edits);

  Object.assign(todos, getMenuTodoContext(menu));

  for (const child of getDescendantElements(menu)) {
    imports.push(...editDropdownItem(child, edits));
  }

  return { todos, imports };
}
