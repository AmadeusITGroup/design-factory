import { ASTWithSource, LiteralPrimitive, TmplAstElement } from '@angular/compiler';
import {
  findBoundAttribute,
  findTextAttribute,
  getStartTagAttributesOffset,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';

export function editDismissibleInput(element: TmplAstElement, edits: TemplateEdit[]) {
  const textAttribute = findTextAttribute(element, 'dismissible');
  if (textAttribute) {
    if (textAttribute.value === 'false') {
      edits.push(removeTextAttribute(textAttribute));
    } else if (textAttribute.value === 'true' && textAttribute.valueSpan) {
      edits.push({
        start: textAttribute.sourceSpan.start.offset,
        end: textAttribute.sourceSpan.end.offset,
        text: 'dismissible'
      });
    }
    return;
  }

  const boundAttribute = findBoundAttribute(element, 'dismissible');
  if (boundAttribute) {
    const value = boundAttribute.value;
    const expression = value instanceof ASTWithSource ? value.ast : value;
    if (expression instanceof LiteralPrimitive && typeof expression.value === 'boolean') {
      edits.push(
        expression.value
          ? {
              start: boundAttribute.sourceSpan.start.offset,
              end: boundAttribute.sourceSpan.end.offset,
              text: 'dismissible'
            }
          : removeTextAttribute(boundAttribute)
      );
    }
    return;
  }

  const insertOffset = getStartTagAttributesOffset(element);
  edits.push({
    start: insertOffset,
    end: insertOffset,
    text: ' dismissible'
  });
}
