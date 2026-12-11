import { TmplAstBoundAttribute, TmplAstElement } from '@angular/compiler';
import { findBoundEvent, TemplateEdit } from '../../shared/template-edits';
import { mapStaticPlacement } from '../../shared/static-placement';
import { getMenuClassPlacement, getMenuSize } from './template-menu';
import { DropdownTemplateTodoContext } from './template-todos';
import { getAttributeValue, getDropdownAttribute, getEventValue, removeAttribute } from './template-helpers';

export interface DropdownTemplateContext {
  usedReferenceNames: Set<string>;
}

const WRAPPER_UNSUPPORTED_POSITIONING_ATTRIBUTES = ['display', 'popperOptions'];
const WRAPPER_MOVED_ATTRIBUTES = [
  'placement',
  'open',
  'autoClose',
  'dropdownClass',
  'container',
  ...WRAPPER_UNSUPPORTED_POSITIONING_ATTRIBUTES
];

export function getUniqueReferenceName(context: DropdownTemplateContext): string {
  let referenceName = 'dropdownMenu';
  let index = 1;
  while (context.usedReferenceNames.has(referenceName)) {
    referenceName = `dropdownMenu${index++}`;
  }
  context.usedReferenceNames.add(referenceName);
  return referenceName;
}

export function getProgrammaticReferenceName(element: TmplAstElement): string | null {
  return element.references.find((reference) => reference.value === 'ngbDropdown')?.name ?? null;
}

export function getDropdownReferenceName(element: TmplAstElement, context: DropdownTemplateContext): string {
  return getProgrammaticReferenceName(element) ?? getUniqueReferenceName(context);
}

export function getMovedWrapperAttributes(wrapper: TmplAstElement, menu: TmplAstElement): string[] {
  const attributes: string[] = [];
  const placement = getDropdownAttribute(wrapper, 'placement');
  const open = getDropdownAttribute(wrapper, 'open');
  const openChange = findBoundEvent(wrapper, 'openChange');
  const container = getDropdownAttribute(wrapper, 'container');
  const menuSize = getMenuSize(menu);
  const menuClassPlacement = getMenuClassPlacement(menu);

  if (open instanceof TmplAstBoundAttribute) {
    attributes.push(`[opened]="${getAttributeValue(open)}"`);
  } else if (open) {
    const value = getAttributeValue(open);
    attributes.push(value ? `opened="${value}"` : 'opened');
  }

  if (openChange) {
    attributes.push(`(openedChange)="${getEventValue(openChange)}"`);
  }

  if (placement instanceof TmplAstBoundAttribute) {
    attributes.push(`[placement]="${getAttributeValue(placement)}"`);
  } else if (placement) {
    const mappedPlacement = mapStaticPlacement(getAttributeValue(placement));
    if (mappedPlacement) {
      attributes.push(`placement="${mappedPlacement}"`);
    }
  } else if (menuClassPlacement) {
    attributes.push(`placement="${menuClassPlacement}"`);
  }

  if (menuSize) {
    attributes.push(`size="${menuSize}"`);
  }

  if (container) {
    attributes.push(
      container.sourceSpan.start.file.content.slice(container.sourceSpan.start.offset, container.sourceSpan.end.offset)
    );
  }

  return attributes;
}

export function editWrapper(wrapper: TmplAstElement, edits: TemplateEdit[]) {
  const dropdown = getDropdownAttribute(wrapper, 'ngbDropdown');
  const openChange = findBoundEvent(wrapper, 'openChange');

  if (dropdown) {
    edits.push(removeAttribute(dropdown));
  }
  for (const reference of wrapper.references) {
    if (reference.value === 'ngbDropdown') {
      edits.push(removeAttribute(reference));
    }
  }
  for (const name of WRAPPER_MOVED_ATTRIBUTES) {
    const attribute = getDropdownAttribute(wrapper, name);
    if (attribute) {
      edits.push(removeAttribute(attribute));
    }
  }
  if (openChange) {
    edits.push(removeAttribute(openChange));
  }
}

export function getUnsupportedWrapperTodos(wrapper: TmplAstElement): DropdownTemplateTodoContext {
  return {
    autoClose: !!getDropdownAttribute(wrapper, 'autoClose'),
    customPositioning:
      !!getDropdownAttribute(wrapper, 'dropdownClass') ||
      WRAPPER_UNSUPPORTED_POSITIONING_ATTRIBUTES.some((name) => !!getDropdownAttribute(wrapper, name)) ||
      getDropdownAttribute(wrapper, 'placement') instanceof TmplAstBoundAttribute,
    programmaticApi: !!getProgrammaticReferenceName(wrapper)
  };
}
