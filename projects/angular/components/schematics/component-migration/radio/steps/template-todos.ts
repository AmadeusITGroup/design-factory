import { TmplAstElement } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';

export interface RadioTemplateTodoContext {
  migrated?: boolean;
  missingAccessibleName?: boolean;
  missingLabel?: boolean;
  mixedFormBinding?: boolean;
  noFormBinding?: boolean;
  dynamicName?: boolean;
  ambiguousContainer?: boolean;
}

export const RADIO_REVIEW_TODO: MigrationTodo = {
  code: 'radio.review',
  message: 'This radio group was migrated automatically. Verify behavior, labeling, and visual appearance.'
};

export const RADIO_MISSING_ACCESSIBLE_NAME_TODO: MigrationTodo = {
  code: 'radio.missing-accessible-name',
  marker: 'human',
  message:
    'This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby.'
};

export const RADIO_MISSING_LABEL_TODO: MigrationTodo = {
  code: 'radio.missing-label',
  marker: 'human',
  message: 'This df-radio has no recognizable label content. Add a label so the option is accessible.'
};

export const RADIO_AMBIGUOUS_CONTAINER_TODO: MigrationTodo = {
  code: 'radio.ambiguous-container',
  marker: 'human',
  message:
    'This <ng-template> is referenced by multiple (or no) *ngTemplateOutlet call sites, so its container could not ' +
    'be resolved unambiguously. A df-radio-group was added inside it; verify it produces the intended markup at ' +
    'every call site.'
};

export const RADIO_MIXED_FORM_BINDING_TODO: MigrationTodo = {
  code: 'radio.mixed-form-binding',
  marker: 'human',
  message:
    'Radio items use mixed value-binding patterns, or a checked handler could not be rewritten safely. Review the group manually.'
};

export const RADIO_NO_FORM_BINDING_TODO: MigrationTodo = {
  code: 'radio.no-form-binding',
  marker: 'human',
  message:
    'This radio group has no reactive value source to hoist. The schematic created an unbound group; add a form binding manually if these options should be controlled by a form.'
};

export const RADIO_DYNAMIC_NAME_TODO: MigrationTodo = {
  code: 'radio.dynamic-name',
  message:
    'Radio name binding could not be migrated safely. Hoist a uniform name onto df-radio-group after verifying the intended grouping.'
};

export function editRadioTemplateTodos(
  element: TmplAstElement,
  edits: TemplateEdit[],
  context: RadioTemplateTodoContext,
  // The comment normally anchors to `element` itself, but a hoisted/synthesized `<df-radio-group>`
  // is inserted elsewhere in the template, so callers can pass the actual node it precedes instead.
  anchorElement: TmplAstElement = element
) {
  const todos: MigrationTodo[] = [];

  if (context.migrated) {
    todos.push(RADIO_REVIEW_TODO);
  }
  if (context.missingAccessibleName) {
    todos.push(RADIO_MISSING_ACCESSIBLE_NAME_TODO);
  }
  if (context.missingLabel) {
    todos.push(RADIO_MISSING_LABEL_TODO);
  }
  if (context.mixedFormBinding) {
    todos.push(RADIO_MIXED_FORM_BINDING_TODO);
  }
  if (context.noFormBinding) {
    todos.push(RADIO_NO_FORM_BINDING_TODO);
  }
  if (context.dynamicName) {
    todos.push(RADIO_DYNAMIC_NAME_TODO);
  }
  if (context.ambiguousContainer) {
    todos.push(RADIO_AMBIGUOUS_CONTAINER_TODO);
  }

  editTemplateTodos(anchorElement, todos, edits);
}
