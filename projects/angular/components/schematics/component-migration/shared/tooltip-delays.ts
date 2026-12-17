import type { TmplAstElement } from '@angular/compiler';
import { findTemplateAttribute, removeTemplateAttribute, renameTemplateAttribute } from './template-attributes';
import type { TemplateEdit } from './template-edits';

const delayInputs = {
  openDelay: 'dfTooltipOpenDelay',
  closeDelay: 'dfTooltipCloseDelay'
};

export function renameTooltipDelays(element: TmplAstElement, edits: TemplateEdit[]) {
  for (const [legacy, name] of Object.entries(delayInputs)) {
    const attribute = findTemplateAttribute(element, legacy);
    if (attribute) {
      renameTemplateAttribute(attribute, name, edits);
    }
  }
}

export function removeUnsupportedDelays(element: TmplAstElement, edits: TemplateEdit[]): boolean {
  const attributes = Object.keys(delayInputs)
    .map((name) => findTemplateAttribute(element, name))
    .filter((attribute) => !!attribute);
  edits.push(...attributes.map((attribute) => removeTemplateAttribute(attribute)));
  return attributes.length > 0;
}
