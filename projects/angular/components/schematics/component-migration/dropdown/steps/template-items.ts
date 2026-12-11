import { BindingType, TmplAstBoundAttribute, TmplAstElement } from '@angular/compiler';
import { getStaticClassTokens, TemplateEdit } from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';
import { DROPDOWN_IMPORTS } from './template-imports';
import { editDropdownTemplateTodos } from './template-todos';
import {
  editStaticClassTokens,
  getDescendantElements,
  getDropdownAttribute,
  hasAttributeOrInput,
  hasNgbDropdownItem,
  insertStartTagAttributes,
  renameAttribute
} from './template-helpers';

function getClassBinding(element: TmplAstElement, name: string): TmplAstBoundAttribute | undefined {
  return element.inputs.find((input) => input.type === BindingType.Class && input.name === name);
}

export function isSeparatorContent(element: TmplAstElement): boolean {
  return element.name === 'hr' || element.name === 'df-separator';
}

export function hasMigratableMenuContent(menu: TmplAstElement): boolean {
  return getDescendantElements(menu).some((element) => hasNgbDropdownItem(element) || isSeparatorContent(element));
}

export function editDropdownItem(element: TmplAstElement, edits: TemplateEdit[]): StandaloneImportRequirement[] {
  const item = getDropdownAttribute(element, 'ngbDropdownItem');
  if (!item) {
    return [];
  }

  if (element.name !== 'button' && element.name !== 'a') {
    editDropdownTemplateTodos(element, edits, { unsupportedItemHost: true });
    return [];
  }

  renameAttribute(item, 'dfDropdownItem', edits);

  const removableClasses = new Set(['dropdown-item']);
  if (getStaticClassTokens(element).includes('active') && !hasAttributeOrInput(element, 'active')) {
    removableClasses.add('active');
    insertStartTagAttributes(element, ['active'], edits);
  }
  editStaticClassTokens(element, removableClasses, edits);

  const activeBinding = getClassBinding(element, 'active');
  if (activeBinding) {
    renameAttribute(activeBinding, 'active', edits);
  }

  return [element.name === 'button' ? DROPDOWN_IMPORTS.itemButton : DROPDOWN_IMPORTS.itemLink];
}
