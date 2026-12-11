import { TmplAstElement } from '@angular/compiler';
import { TemplateEdit } from '../../shared/template-edits';

export function editTemplateReference(element: TmplAstElement, edits: TemplateEdit[]) {
  for (const reference of element.references) {
    if (reference.value !== 'ngbAlert') {
      continue;
    }

    edits.push({
      start: reference.sourceSpan.start.offset,
      end: reference.sourceSpan.end.offset,
      text: `#${reference.name}`
    });
  }
}
