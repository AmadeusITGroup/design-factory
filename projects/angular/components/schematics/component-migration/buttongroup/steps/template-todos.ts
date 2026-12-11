import { TmplAstElement } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';

export interface ButtongroupTemplateTodoContext {
  migrated?: boolean;
  dynamicClass?: boolean;
  requiresButtonMigration?: boolean;
  requiresDropdownMigration?: boolean;
  mixedChildren?: boolean;
  unsupportedButtonInputs?: boolean;
  unsupportedStructure?: boolean;
  selectionPattern?: boolean;
  toolbar?: boolean;
  radioMixedFormBinding?: boolean;
  radioNoFormBinding?: boolean;
  radioDynamicName?: boolean;
  radioMissingLabel?: boolean;
}

const BUTTONGROUP_REVIEW_TODO: MigrationTodo = {
  code: 'buttongroup.review',
  message: 'This button group was migrated automatically. Verify behavior and visual appearance.'
};

const BUTTONGROUP_DYNAMIC_CLASS_TODO: MigrationTodo = {
  code: 'buttongroup.dynamic-class',
  message: 'Dynamic legacy button group classes were not migrated. Check whether they still target legacy classes.'
};

const BUTTONGROUP_REQUIRES_BUTTON_MIGRATION_TODO: MigrationTodo = {
  code: 'buttongroup.requires-button-migration',
  message: 'Legacy or unsupported button-like children remain. Migrate those children before converting this group.'
};

const BUTTONGROUP_REQUIRES_DROPDOWN_MIGRATION_TODO: MigrationTodo = {
  code: 'buttongroup.requires-dropdown-migration',
  message: 'Legacy dropdown children remain. Run the dropdown migration before converting this group.'
};

const BUTTONGROUP_MIXED_CHILDREN_TODO: MigrationTodo = {
  code: 'buttongroup.mixed-children',
  marker: 'human',
  message: 'Button group contains non-button child structure. Verify the structure before converting the container.'
};

const BUTTONGROUP_UNSUPPORTED_BUTTON_INPUTS_TODO: MigrationTodo = {
  code: 'buttongroup.unsupported-button-inputs',
  marker: 'human',
  message:
    'Migrated button children use inputs that the button group overrides or does not support. Review those inputs before converting the group.'
};

const BUTTONGROUP_UNSUPPORTED_STRUCTURE_TODO: MigrationTodo = {
  code: 'buttongroup.unsupported-structure',
  marker: 'human',
  message: 'This legacy button group structure was not migrated by the initial deterministic pass.'
};

const BUTTONGROUP_SELECTION_PATTERN_TODO: MigrationTodo = {
  code: 'buttongroup.selection-pattern',
  marker: 'human',
  message:
    'Checkbox button groups and unrecognized radio button group structures are not migrated by the current button group schematic.'
};

const BUTTONGROUP_TOOLBAR_TODO: MigrationTodo = {
  code: 'buttongroup.toolbar',
  marker: 'human',
  message: 'Button toolbars coordinate multiple groups and were not migrated automatically.'
};

const BUTTONGROUP_RADIO_MIXED_FORM_BINDING_TODO: MigrationTodo = {
  code: 'buttongroup.radio-mixed-form-binding',
  marker: 'human',
  message:
    'Radio button items use mixed value-binding patterns, or a checked handler could not be rewritten safely. Review the group manually.'
};

const BUTTONGROUP_RADIO_NO_FORM_BINDING_TODO: MigrationTodo = {
  code: 'buttongroup.radio-no-form-binding',
  marker: 'human',
  message:
    'This radio button group has no reactive value source to hoist. Add a group binding manually after conversion if the group should be controlled.'
};

const BUTTONGROUP_RADIO_DYNAMIC_NAME_TODO: MigrationTodo = {
  code: 'buttongroup.radio-dynamic-name',
  message:
    'Radio button name binding could not be migrated safely. Hoist a uniform name onto df-radio-button-group after verifying the intended grouping.'
};

const BUTTONGROUP_RADIO_MISSING_LABEL_TODO: MigrationTodo = {
  code: 'buttongroup.radio-missing-label',
  marker: 'human',
  message: 'This df-radio-button has no recognizable label content. Add a label so the option is accessible.'
};

export function editButtongroupTemplateTodos(
  element: TmplAstElement,
  edits: TemplateEdit[],
  context: ButtongroupTemplateTodoContext
) {
  const todos: MigrationTodo[] = [];

  if (context.migrated) {
    todos.push(BUTTONGROUP_REVIEW_TODO);
  }
  if (context.dynamicClass) {
    todos.push(BUTTONGROUP_DYNAMIC_CLASS_TODO);
  }
  if (context.requiresButtonMigration) {
    todos.push(BUTTONGROUP_REQUIRES_BUTTON_MIGRATION_TODO);
  }
  if (context.requiresDropdownMigration) {
    todos.push(BUTTONGROUP_REQUIRES_DROPDOWN_MIGRATION_TODO);
  }
  if (context.mixedChildren) {
    todos.push(BUTTONGROUP_MIXED_CHILDREN_TODO);
  }
  if (context.unsupportedButtonInputs) {
    todos.push(BUTTONGROUP_UNSUPPORTED_BUTTON_INPUTS_TODO);
  }
  if (context.unsupportedStructure) {
    todos.push(BUTTONGROUP_UNSUPPORTED_STRUCTURE_TODO);
  }
  if (context.selectionPattern) {
    todos.push(BUTTONGROUP_SELECTION_PATTERN_TODO);
  }
  if (context.toolbar) {
    todos.push(BUTTONGROUP_TOOLBAR_TODO);
  }
  if (context.radioMixedFormBinding) {
    todos.push(BUTTONGROUP_RADIO_MIXED_FORM_BINDING_TODO);
  }
  if (context.radioNoFormBinding) {
    todos.push(BUTTONGROUP_RADIO_NO_FORM_BINDING_TODO);
  }
  if (context.radioDynamicName) {
    todos.push(BUTTONGROUP_RADIO_DYNAMIC_NAME_TODO);
  }
  if (context.radioMissingLabel) {
    todos.push(BUTTONGROUP_RADIO_MISSING_LABEL_TODO);
  }

  editTemplateTodos(element, todos, edits);
}
