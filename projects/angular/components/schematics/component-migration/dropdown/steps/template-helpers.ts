import {
  TmplAstBoundAttribute,
  TmplAstBoundEvent,
  TmplAstElement,
  TmplAstReference,
  TmplAstTextAttribute
} from '@angular/compiler';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findBoundAttribute,
  findTextAttribute,
  getDescendantElements,
  hasAttributeOrInput,
  insertStartTagAttributes,
  TemplateEdit
} from '../../shared/template-edits';

export type DropdownAttribute = TmplAstTextAttribute | TmplAstBoundAttribute;
export type DropdownEditableNode = DropdownAttribute | TmplAstBoundEvent | TmplAstReference;

export {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  getDescendantElements,
  hasAttributeOrInput,
  insertStartTagAttributes
};

function getAttributeKeySpan(attribute: DropdownEditableNode) {
  return attribute.keySpan ?? attribute.sourceSpan;
}

export function renameAttribute(attribute: DropdownEditableNode, name: string, edits: TemplateEdit[]) {
  const keySpan = getAttributeKeySpan(attribute);
  edits.push({
    start: keySpan.start.offset,
    end: keySpan.end.offset,
    text: name
  });
}

export function removeAttribute(attribute: DropdownEditableNode): TemplateEdit {
  const content = attribute.sourceSpan.start.file.content;
  const start = attribute.sourceSpan.start.offset;
  return {
    start: /\s/.test(content[start - 1] ?? '') ? start - 1 : start,
    end: attribute.sourceSpan.end.offset,
    text: ''
  };
}

export function getAttributeValue(attribute: DropdownAttribute | undefined): string {
  return (
    attribute?.valueSpan?.toString().trim() ?? (typeof attribute?.value === 'string' ? attribute.value.trim() : '')
  );
}

export function getEventValue(event: TmplAstBoundEvent | undefined): string {
  return ((event?.handler as { source?: string } | undefined)?.source ?? '').trim();
}

export function getDropdownAttribute(element: TmplAstElement, name: string): DropdownAttribute | undefined {
  return findTextAttribute(element, name) ?? findBoundAttribute(element, name);
}

export function hasNgbDropdown(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbDropdown');
}

export function hasNgbDropdownToggle(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbDropdownToggle') || hasAttributeOrInput(element, 'dropdownToggle');
}

export function hasNgbDropdownMenu(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbDropdownMenu');
}

export function hasNgbDropdownItem(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbDropdownItem');
}

export function hasNgbDropdownAnchor(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbDropdownAnchor');
}
