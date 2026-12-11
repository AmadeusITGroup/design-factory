import { TmplAstBoundAttribute, TmplAstElement, TmplAstTextAttribute } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import {
  editEndTagName,
  editStartTagName,
  findBoundAttribute,
  findTextAttribute,
  getElementInnerSource,
  getStartTagInsertOffset,
  hasAttributeOrInput,
  TemplateEdit
} from '../../shared/template-edits';

type RatingAttribute = TmplAstTextAttribute | TmplAstBoundAttribute;

const BOUND_ATTRIBUTE_RENAMES = new Map([
  ['attr.id', 'id'],
  ['attr.tabindex', 'tabindex'],
  ['attr.aria-label', 'aria-label'],
  ['attr.aria-labelledby', 'aria-labelledby'],
  ['attr.aria-describedby', 'aria-describedby'],
  ['attr.aria-required', 'required'],
  ['aria-required', 'required']
]);

function editKeySpan(
  attribute: { keySpan?: { start: { offset: number }; end: { offset: number } } },
  name: string,
  edits: TemplateEdit[]
) {
  const keySpan = attribute.keySpan;
  if (!keySpan) {
    return;
  }

  if (edits.some((edit) => edit.start === keySpan.start.offset && edit.end === keySpan.end.offset)) {
    return;
  }

  edits.push({ start: keySpan.start.offset, end: keySpan.end.offset, text: name });
}

function editRateInput(element: TmplAstElement, edits: TemplateEdit[]) {
  for (const attribute of [...element.attributes, ...element.inputs].filter(
    (candidate): candidate is RatingAttribute => candidate.name === 'rate'
  )) {
    if (attribute instanceof TmplAstTextAttribute && /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(attribute.value)) {
      edits.push({
        start: attribute.sourceSpan.start.offset,
        end: attribute.sourceSpan.end.offset,
        text: `[value]="${attribute.value}"`
      });
    } else {
      editKeySpan(attribute, 'value', edits);
    }
  }

  for (const output of element.outputs) {
    if (output.name === 'rateChange' && output.keySpan?.toString() === 'rateChange') {
      editKeySpan(output, 'valueChange', edits);
    }
  }
}

function editHostBindings(element: TmplAstElement, edits: TemplateEdit[]) {
  const staticAriaRequired = findTextAttribute(element, 'aria-required');
  if (staticAriaRequired) {
    editKeySpan(staticAriaRequired, 'required', edits);
  }

  for (const input of element.inputs) {
    const replacement = BOUND_ATTRIBUTE_RENAMES.get(input.keySpan?.toString() ?? '');
    if (replacement) {
      editKeySpan(input, replacement, edits);
    }
  }
}

function hasCustomTemplate(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'starTemplate') ||
    !!findBoundAttribute(element, 'starTemplate') ||
    getElementInnerSource(element).trim().length > 0
  );
}

function editRatingTodos(element: TmplAstElement, edits: TemplateEdit[]) {
  const todos: MigrationTodo[] = [
    {
      code: 'rating.review',
      message: 'This rating was migrated automatically. Verify behavior, forms integration, and visual appearance.'
    }
  ];

  if (hasCustomTemplate(element)) {
    todos.push({
      code: 'rating.custom-template',
      message:
        'DfRating has fixed stars and does not project a custom star template. Remove or replace this legacy template using the rating guide.'
    });
  }

  editTemplateTodos(element, todos, edits);
}

function editDefaultMax(element: TmplAstElement, edits: TemplateEdit[]) {
  if (hasAttributeOrInput(element, 'max')) {
    return;
  }

  const offset = getStartTagInsertOffset(element);
  edits.push({ start: offset, end: offset, text: ' max="10"' });
}

export function editRatingElement(element: TmplAstElement, edits: TemplateEdit[]) {
  editRatingTodos(element, edits);
  editRateInput(element, edits);
  editHostBindings(element, edits);
  editDefaultMax(element, edits);
  editStartTagName(element, 'df-rating', edits);
  editEndTagName(element, 'df-rating', edits);
}
