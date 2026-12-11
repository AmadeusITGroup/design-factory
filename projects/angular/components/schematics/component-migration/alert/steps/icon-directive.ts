import { TmplAstElement } from '@angular/compiler';
import { findTextAttribute, removeTextAttribute, TemplateEdit } from '../../shared/template-edits';

export function editIconDirective(element: TmplAstElement, edits: TemplateEdit[]) {
  const iconDirective = findTextAttribute(element, 'dfInsertAlertIcon');
  if (iconDirective) {
    edits.push(removeTextAttribute(iconDirective));
  }
}
