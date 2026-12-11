import { TmplAstElement } from '@angular/compiler';
import { TemplateEdit } from '../../shared/template-edits';

export function editSelector(element: TmplAstElement, edits: TemplateEdit[]) {
  const startTagOffset = element.startSourceSpan.start.offset;
  edits.push({
    start: startTagOffset + 1,
    end: startTagOffset + 10,
    text: 'df-alert'
  });

  if (element.endSourceSpan) {
    edits.push({
      start: element.endSourceSpan.start.offset + 2,
      end: element.endSourceSpan.start.offset + 11,
      text: 'df-alert'
    });
  }
}
