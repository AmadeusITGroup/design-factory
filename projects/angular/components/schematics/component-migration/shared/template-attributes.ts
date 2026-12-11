import {
  TmplAstBoundAttribute,
  TmplAstBoundEvent,
  TmplAstElement,
  TmplAstReference,
  TmplAstTextAttribute,
  TmplAstVariable
} from '@angular/compiler';
import { getStartTagSourceText } from './legacy-item-attributes';
import { findBoundAttribute, findTextAttribute, TemplateEdit } from './template-edits';

export type TemplateAttribute = TmplAstTextAttribute | TmplAstBoundAttribute;

export interface StartTagAttribute {
  text: string;
  start: number;
  end: number;
  nameStart: number;
  nameEnd: number;
}

function getAttributeKeySpan(attribute: TemplateAttribute) {
  return attribute.keySpan ?? attribute.sourceSpan;
}

export function findTemplateAttribute(element: TmplAstElement, name: string): TemplateAttribute | undefined {
  return findTextAttribute(element, name) ?? findBoundAttribute(element, name);
}

export function renameTemplateAttribute(attribute: TemplateAttribute, name: string, edits: TemplateEdit[]) {
  const keySpan = getAttributeKeySpan(attribute);
  edits.push({
    start: keySpan.start.offset,
    end: keySpan.end.offset,
    text: name
  });
}

export function removeTemplateAttribute(
  attribute: TemplateAttribute | TmplAstBoundEvent | TmplAstReference | TmplAstVariable
): TemplateEdit {
  const content = attribute.sourceSpan.start.file.content;
  const start = attribute.sourceSpan.start.offset;
  return {
    start: /\s/.test(content[start - 1] ?? '') ? start - 1 : start,
    end: attribute.sourceSpan.end.offset,
    text: ''
  };
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function getStartTagAttribute(element: TmplAstElement, name: string): StartTagAttribute | null {
  const start = element.startSourceSpan.start.offset;
  const match = new RegExp(`(\\s+)(${escapeRegExp(name)})(?=[\\s=/>])(?:\\s*=\\s*("[^"]*"|'[^']*'|[^\\s>]+))?`).exec(
    getStartTagSourceText(element)
  );
  if (!match) {
    return null;
  }

  const attributeStart = start + match.index;
  const nameStart = attributeStart + match[1].length;
  return {
    text: match[0].trim(),
    start: attributeStart,
    end: attributeStart + match[0].length,
    nameStart,
    nameEnd: nameStart + name.length
  };
}

export function removeStartTagAttribute(element: TmplAstElement, name: string, edits: TemplateEdit[]): void {
  const attribute = getStartTagAttribute(element, name);
  if (attribute) {
    edits.push({ start: attribute.start, end: attribute.end, text: '' });
  }
}

export function renameStartTagAttribute(
  element: TmplAstElement,
  name: string,
  newName: string,
  edits: TemplateEdit[]
): void {
  const attribute = getStartTagAttribute(element, name);
  if (attribute) {
    edits.push({ start: attribute.nameStart, end: attribute.nameEnd, text: newName });
  }
}

export function setTemplateAttributeValue(attribute: TemplateAttribute, value: string, edits: TemplateEdit[]) {
  const valueSpan = attribute.valueSpan;
  if (!valueSpan) {
    return;
  }

  edits.push({
    start: valueSpan.start.offset,
    end: valueSpan.end.offset,
    text: value
  });
}

export function getTemplateAttributeValue(attribute: TemplateAttribute | undefined): string | null {
  if (!attribute) {
    return null;
  }

  return attribute.valueSpan?.toString().trim() ?? (typeof attribute.value === 'string' ? attribute.value.trim() : '');
}

export function isBoundTemplateAttribute(attribute: TemplateAttribute): attribute is TmplAstBoundAttribute {
  return attribute instanceof TmplAstBoundAttribute;
}

export function isTextTemplateAttribute(attribute: TemplateAttribute): attribute is TmplAstTextAttribute {
  return attribute instanceof TmplAstTextAttribute;
}
