import { TmplAstElement } from '@angular/compiler';
import { editEndTagName, editStartTagName, TemplateEdit } from '../../shared/template-edits';

export function editToastSelector(element: TmplAstElement, edits: TemplateEdit[]) {
  editStartTagName(element, 'df-toast', edits);
  editEndTagName(element, 'df-toast', edits);
}
