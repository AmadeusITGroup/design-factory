import { TmplAstElement } from '@angular/compiler';
import { findBoundAttribute, findTextAttribute, TemplateEdit } from '../../shared/template-edits';

const SUPPORTED_TYPES = new Set(['success', 'info', 'warning', 'danger', 'tip']);
const UNSUPPORTED_TYPE_REPLACEMENTS = new Map([
  ['primary', 'info'],
  ['secondary', 'info'],
  ['light', 'info'],
  ['dark', 'info']
]);

export function editStaticType(element: TmplAstElement, edits: TemplateEdit[]) {
  if (findBoundAttribute(element, 'type')) {
    return;
  }

  const typeAttribute = findTextAttribute(element, 'type');
  if (!typeAttribute || !typeAttribute.valueSpan || typeAttribute.value.includes('{{')) {
    return;
  }

  if (SUPPORTED_TYPES.has(typeAttribute.value)) {
    return;
  }

  edits.push({
    start: typeAttribute.valueSpan.start.offset,
    end: typeAttribute.valueSpan.end.offset,
    text: UNSUPPORTED_TYPE_REPLACEMENTS.get(typeAttribute.value) ?? 'info'
  });
}
