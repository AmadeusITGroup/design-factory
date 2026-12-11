import { TmplAstElement } from '@angular/compiler';
import { findBoundEvent, TemplateEdit } from '../../shared/template-edits';

export function editCloseOutput(element: TmplAstElement, edits: TemplateEdit[]) {
  if (findBoundEvent(element, 'closed')) {
    return;
  }

  const closeOutput = findBoundEvent(element, 'close');
  if (closeOutput?.keySpan) {
    edits.push({
      start: closeOutput.keySpan.start.offset,
      end: closeOutput.keySpan.end.offset,
      text: 'closed'
    });
  }
}
