import { BindingType, TmplAstBoundAttribute, TmplAstBoundEvent, TmplAstElement, TmplAstText } from '@angular/compiler';
import {
  findTextAttribute,
  getStaticClassTokens,
  removeRoleAttribute,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';

export const LEGACY_DISABLED_CLASS = 'disabled';
export const KEY_EVENT = /^key(?:up|down|press)(?:\.|$)/;
export const EVENT_REFERENCE = /\$event\b/;

export function getSourceText(element: TmplAstElement, span: { start: { offset: number }; end: { offset: number } }) {
  return element.sourceSpan.start.file.content.slice(span.start.offset, span.end.offset);
}

export function getBoundValue(element: TmplAstElement, input: TmplAstBoundAttribute): string {
  return input.valueSpan ? getSourceText(element, input.valueSpan) : '';
}

export function getHandlerSource(element: TmplAstElement, output: TmplAstBoundEvent): string {
  return getSourceText(element, output.handlerSpan);
}

/**
 * `name="value"` for a value copied from the source. A single-quoted source value may contain `"`: it is then wrapped
 * in single quotes, or `"` is escaped when both quote types are used.
 */
export function formatBinding(name: string, value: string): string {
  if (!value.includes('"')) {
    return `${name}="${value}"`;
  }
  return value.includes("'") ? `${name}="${value.replace(/"/g, '&quot;')}"` : `${name}='${value}'`;
}

export function normalizeExpression(expression: string): string {
  return expression.replace(/[\s;]+$/, '').trim();
}

export function findBinding(element: TmplAstElement, type: BindingType, name: string) {
  return element.inputs.find((input) => input.type === type && input.name === name);
}

function getBoundDisabledSources(element: TmplAstElement): TmplAstBoundAttribute[] {
  return [
    findBinding(element, BindingType.Class, 'disabled'),
    findBinding(element, BindingType.Attribute, 'disabled'),
    findBinding(element, BindingType.Attribute, 'aria-disabled')
  ].filter((input): input is TmplAstBoundAttribute => !!input);
}

/**
 * `disabled` input derived from the legacy disabled sources of an element, or `null`. An existing `[disabled]` binding
 * is only returned when `includeProperty` is set (it is kept as is on the migrated host).
 */
export function getDisabledInput(element: TmplAstElement, includeProperty = false): string | null {
  const property = findBinding(element, BindingType.Property, 'disabled');
  if (property) {
    return includeProperty ? formatBinding('[disabled]', getBoundValue(element, property)) : null;
  }
  if (
    getStaticClassTokens(element).includes(LEGACY_DISABLED_CLASS) ||
    findTextAttribute(element, 'disabled') ||
    findTextAttribute(element, 'aria-disabled')?.value === 'true'
  ) {
    return 'disabled';
  }
  const bound = getBoundDisabledSources(element)[0];
  if (!bound) {
    return null;
  }
  const value = getBoundValue(element, bound);
  // `booleanAttribute` treats `0` and `''` as true, unlike class bindings
  return formatBinding('[disabled]', bound.type === BindingType.Class ? `!!(${value})` : value);
}

/** Removes legacy disabled sources and returns the `disabled` input to add, if any. */
export function editDisabledState(element: TmplAstElement, edits: TemplateEdit[]): string | null {
  for (const source of [
    findTextAttribute(element, 'disabled'),
    findTextAttribute(element, 'aria-disabled'),
    ...getBoundDisabledSources(element)
  ]) {
    if (source) {
      edits.push(removeTextAttribute(source));
    }
  }
  return getDisabledInput(element);
}

/** Removes the `role` and `tabindex` attributes, which the tag components manage. */
export function removeRoleAndTabindex(element: TmplAstElement, edits: TemplateEdit[]) {
  removeRoleAttribute(element, edits);
  for (const tabindex of [
    findTextAttribute(element, 'tabindex'),
    findBinding(element, BindingType.Attribute, 'tabindex')
  ]) {
    if (tabindex) {
      edits.push(removeTextAttribute(tabindex));
    }
  }
}

/** Plain static text content (icons without children allowed), or `null` when the content is not plain text. */
function getPlainTextContent(element: TmplAstElement, ignored?: TmplAstElement): string | null {
  let text = '';
  for (const child of element.children) {
    if (child === ignored) {
      continue;
    }
    if (child instanceof TmplAstText) {
      text += child.value;
    } else if (!(child instanceof TmplAstElement) || child.children.length > 0) {
      return null;
    }
  }
  text = text.replace(/\s+/g, ' ').trim();
  return text || null;
}

export function escapeAttributeValue(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

export interface AriaLabelResult {
  input: string | null;
  /** `generated` from the text content or `fallback` label used: both need a review. */
  source: 'kept' | 'fallback' | 'generated' | 'missing';
}

/**
 * Keeps a static `aria-label`, turns `[attr.aria-label]` into the required `aria-label` input, then uses the fallback
 * label or the plain text content (`ignored` child excluded).
 */
export function editAriaLabel(
  element: TmplAstElement,
  edits: TemplateEdit[],
  fallback: string | null = null,
  ignored?: TmplAstElement
): AriaLabelResult {
  if (findTextAttribute(element, 'aria-label') || findBinding(element, BindingType.Property, 'aria-label')) {
    return { input: null, source: 'kept' };
  }

  const attributeBinding = findBinding(element, BindingType.Attribute, 'aria-label');
  if (attributeBinding) {
    edits.push({
      start: attributeBinding.sourceSpan.start.offset,
      end: attributeBinding.sourceSpan.end.offset,
      text: formatBinding('[aria-label]', getBoundValue(element, attributeBinding))
    });
    return { input: null, source: 'kept' };
  }

  if (fallback) {
    return { input: fallback, source: 'fallback' };
  }
  const text = getPlainTextContent(element, ignored);
  return text
    ? { input: `aria-label="${escapeAttributeValue(text)}"`, source: 'generated' }
    : { input: null, source: 'missing' };
}
