import { TmplAstElement } from '@angular/compiler';
import { findBoundAttribute, findTextAttribute, TemplateEdit } from '../../shared/template-edits';

export function editAnimationInput(element: TmplAstElement, edits: TemplateEdit[]) {
  if (findTextAttribute(element, 'animated') || findBoundAttribute(element, 'animated')) {
    return;
  }

  const animationAttribute = findTextAttribute(element, 'animation') ?? findBoundAttribute(element, 'animation');
  if (animationAttribute?.keySpan) {
    edits.push({
      start: animationAttribute.keySpan.start.offset,
      end: animationAttribute.keySpan.end.offset,
      text: 'animated'
    });
  }
}
