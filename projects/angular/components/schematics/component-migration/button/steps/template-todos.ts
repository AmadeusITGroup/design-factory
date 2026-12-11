import { TmplAstElement } from '@angular/compiler';
import { BUTTON_DYNAMIC_VISUAL_CLASSES } from '../../shared/button-visual-classes';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { findTextAttribute, TemplateEdit } from '../../shared/template-edits';

interface ButtonTemplateTodoContext {
  hasStaticButtonClass: boolean;
  hasHardStopPattern?: boolean;
  dropdownPattern?: boolean;
  linkPattern?: boolean;
  cardPattern?: boolean;
  projectedIconOnlyContent?: boolean;
  iconOnlyMissingAccessibleName?: boolean;
  nonNativeIconOnlyPattern?: boolean;
  triggerClickPattern?: boolean;
  nonNativeButtonPattern?: boolean;
}

const BUTTON_REVIEW_TODO: MigrationTodo = {
  code: 'button.review',
  message: 'This button was migrated automatically. Verify behavior and visual appearance.'
};

const BUTTON_UNSUPPORTED_STATIC_CLASSES_TODO: MigrationTodo = {
  code: 'button.unsupported-static-classes',
  marker: 'human',
  message: 'Static legacy button classes were not migrated automatically. Convert this button manually.'
};

const BUTTON_DROPDOWN_PATTERN_TODO: MigrationTodo = {
  code: 'button.dropdown-pattern',
  marker: 'human',
  message: 'This button is part of a dropdown and should be handled by the dropdown migration.'
};

const BUTTON_LINK_PATTERN_TODO: MigrationTodo = {
  code: 'button.link-pattern',
  marker: 'human',
  message:
    'This button uses legacy btn-link styling. It probably maps to appearance="text", but btn-link is no longer supported by DF.'
};

const BUTTON_CARD_PATTERN_TODO: MigrationTodo = {
  code: 'button.card-pattern',
  marker: 'human',
  message: 'This button is used as a selectable card and was skipped by the deterministic migration.'
};

const BUTTON_PROJECTED_ICON_ONLY_CONTENT_TODO: MigrationTodo = {
  code: 'button.projected-icon-only-content',
  message:
    'This icon-only button projects content, but dfIconButton ignores projected content. Move icon classes to the host or rebuild the icon logic when the structure is clear.'
};

const BUTTON_ICON_ONLY_ACCESSIBLE_NAME_TODO: MigrationTodo = {
  code: 'button.icon-only-accessible-name',
  marker: 'human',
  message:
    'Verify this icon-only button has the correct accessible name. Add or adjust aria-label or aria-labelledby if needed.'
};

const BUTTON_NON_NATIVE_ICON_ONLY_PATTERN_TODO: MigrationTodo = {
  code: 'button.non-native-icon-only-pattern',
  marker: 'human',
  message:
    'This icon-only legacy button uses a non-native host and was not migrated automatically. Verify whether it should become an interactive button.'
};

const BUTTON_TRIGGER_CLICK_PATTERN_TODO: MigrationTodo = {
  code: 'button.trigger-click-pattern',
  marker: 'human',
  message: 'This legacy button-like trigger uses dfTriggerClick and was skipped by the deterministic migration.'
};

const BUTTON_NON_NATIVE_BUTTON_PATTERN_TODO: MigrationTodo = {
  code: 'button.non-native-button-pattern',
  marker: 'human',
  message: 'This legacy button uses a non-native host and was skipped by the deterministic migration.'
};

export function editButtonReviewTodo(element: TmplAstElement, edits: TemplateEdit[]) {
  editTemplateTodos(element, [BUTTON_REVIEW_TODO], edits);
}

export function editUnsupportedStaticButtonClassesTodo(element: TmplAstElement, edits: TemplateEdit[]) {
  editTemplateTodos(element, [BUTTON_UNSUPPORTED_STATIC_CLASSES_TODO], edits);
}

function hasDynamicLegacyButtonClassBinding(element: TmplAstElement): boolean {
  return element.inputs.some((input) => BUTTON_DYNAMIC_VISUAL_CLASSES.has(input.name));
}

function hasGenericDynamicClassBinding(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'ngClass') ||
    element.inputs.some((input) => input.name === 'ngClass' || input.name === 'class')
  );
}

export function editButtonTemplateTodos(
  element: TmplAstElement,
  edits: TemplateEdit[],
  context: ButtonTemplateTodoContext
) {
  const todos: MigrationTodo[] = [];
  const hasDynamicLegacyClass = hasDynamicLegacyButtonClassBinding(element);
  const hasDynamicClassTodo =
    !context.hasHardStopPattern &&
    (hasDynamicLegacyClass || (context.hasStaticButtonClass && hasGenericDynamicClassBinding(element)));

  if (context.dropdownPattern) {
    todos.push(BUTTON_DROPDOWN_PATTERN_TODO);
  }

  if (context.linkPattern) {
    todos.push(BUTTON_LINK_PATTERN_TODO);
  }

  if (context.cardPattern) {
    todos.push(BUTTON_CARD_PATTERN_TODO);
  }

  if (context.projectedIconOnlyContent) {
    todos.push(BUTTON_PROJECTED_ICON_ONLY_CONTENT_TODO);
  }

  if (context.iconOnlyMissingAccessibleName) {
    todos.push(BUTTON_ICON_ONLY_ACCESSIBLE_NAME_TODO);
  }

  if (context.nonNativeIconOnlyPattern) {
    todos.push(BUTTON_NON_NATIVE_ICON_ONLY_PATTERN_TODO);
  }

  if (context.triggerClickPattern) {
    todos.push(BUTTON_TRIGGER_CLICK_PATTERN_TODO);
  }

  if (context.nonNativeButtonPattern) {
    todos.push(BUTTON_NON_NATIVE_BUTTON_PATTERN_TODO);
  }

  if (hasDynamicClassTodo) {
    todos.push({
      code: 'button.dynamic-class',
      message: 'Dynamic button classes were not migrated. Check whether they still target legacy button classes.'
    });
  }

  if (!context.hasHardStopPattern && hasDynamicLegacyClass) {
    todos.push({
      code: 'button.dynamic-legacy-class',
      message: 'Dynamic legacy button class binding was not migrated. Convert it to button input logic.'
    });
  }

  editTemplateTodos(element, todos, edits);
}
