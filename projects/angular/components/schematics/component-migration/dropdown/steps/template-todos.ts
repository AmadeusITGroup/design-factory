import { TmplAstElement } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';

export interface DropdownTemplateTodoContext {
  migrated?: boolean;
  structure?: boolean;
  dynamicToggleClass?: boolean;
  autoClose?: boolean;
  anchor?: boolean;
  split?: boolean;
  datepicker?: boolean;
  richMenu?: boolean;
  customPositioning?: boolean;
  customMenuClasses?: boolean;
  unsupportedItemHost?: boolean;
  iconOnlyMissingAccessibleName?: boolean;
  btnLinkToggle?: boolean;
  programmaticApi?: boolean;
}

const DROPDOWN_REVIEW_TODO: MigrationTodo = {
  code: 'dropdown.review',
  message: 'This dropdown was migrated automatically. Verify behavior and visual appearance.'
};

const DROPDOWN_STRUCTURE_TODO: MigrationTodo = {
  code: 'dropdown.structure',
  marker: 'human',
  message:
    'Dropdown was left in legacy markup because it is not a supported one-toggle/one-menu pattern. Check adjacent dropdown TODOs for the unsupported feature.'
};

const DROPDOWN_AUTO_CLOSE_TODO: MigrationTodo = {
  code: 'dropdown.auto-close',
  marker: 'human',
  message: 'Legacy autoClose behavior was not migrated. Verify the old dismissal behavior manually.'
};

const DROPDOWN_DYNAMIC_TOGGLE_CLASS_TODO: MigrationTodo = {
  code: 'dropdown.dynamic-toggle-class',
  message: 'Dynamic dropdown toggle classes were not migrated. Check whether they still target legacy button classes.'
};

const DROPDOWN_ANCHOR_TODO: MigrationTodo = {
  code: 'dropdown.anchor',
  marker: 'human',
  message:
    'ngbDropdownAnchor is not supported by the new dropdown API. Rebuild the anchor/toggle relationship manually with a supported toggle or another overlay component.'
};

const DROPDOWN_SPLIT_TODO: MigrationTodo = {
  code: 'dropdown.split',
  marker: 'human',
  message: 'Split dropdown button structure was not migrated. Rebuild the split button manually.'
};

const DROPDOWN_RICH_MENU_TODO: MigrationTodo = {
  code: 'dropdown.rich-menu',
  marker: 'human',
  message:
    'Dropdown menu contains non-item content. This is not supported by the new dropdown API and will not be supported in future versions. Rebuild it with supported dropdown items or another overlay component.'
};

const DROPDOWN_DATEPICKER_TODO: MigrationTodo = {
  code: 'dropdown.datepicker',
  marker: 'human',
  message:
    'Dropdown menu contains an ng-bootstrap datepicker. Datepicker-in-dropdown content is not supported by the new dropdown API. Rebuild it with a datepicker component or another dedicated overlay.'
};

const DROPDOWN_CUSTOM_POSITIONING_TODO: MigrationTodo = {
  code: 'dropdown.custom-positioning',
  marker: 'human',
  message: 'Legacy dropdown positioning configuration was not fully migrated. Verify placement and overlay behavior.'
};

const DROPDOWN_CUSTOM_MENU_CLASSES_TODO: MigrationTodo = {
  code: 'dropdown.custom-menu-classes',
  marker: 'human',
  message: 'Dropdown menu has custom classes. Verify whether the styling still applies to the new overlay.'
};

const DROPDOWN_UNSUPPORTED_ITEM_HOST_TODO: MigrationTodo = {
  code: 'dropdown.unsupported-item-host',
  marker: 'human',
  message: 'ngbDropdownItem is used on an unsupported host. Convert it to a button or link manually.'
};

const DROPDOWN_ICON_ONLY_ACCESSIBLE_NAME_TODO: MigrationTodo = {
  code: 'dropdown.icon-only-accessible-name',
  marker: 'human',
  message: 'Icon-only dropdown toggle needs an accessible name.'
};

const DROPDOWN_BTN_LINK_TOGGLE_TODO: MigrationTodo = {
  code: 'dropdown.btn-link-toggle',
  marker: 'human',
  message: 'btn-link dropdown toggle styling has no direct deterministic visual migration. Verify manually.'
};

const DROPDOWN_PROGRAMMATIC_API_TODO: MigrationTodo = {
  code: 'dropdown.programmatic-api',
  marker: 'human',
  message:
    'Programmatic NgbDropdown API usage was not migrated. Replace open, close, toggle, isOpen, ViewChild, ViewChildren, and template-reference usage with the new API manually.'
};

export function editDropdownTemplateTodos(
  element: TmplAstElement,
  edits: TemplateEdit[],
  context: DropdownTemplateTodoContext
) {
  const todos: MigrationTodo[] = [];

  if (context.migrated) {
    todos.push(DROPDOWN_REVIEW_TODO);
  }
  if (context.structure) {
    todos.push(DROPDOWN_STRUCTURE_TODO);
  }
  if (context.dynamicToggleClass) {
    todos.push(DROPDOWN_DYNAMIC_TOGGLE_CLASS_TODO);
  }
  if (context.autoClose) {
    todos.push(DROPDOWN_AUTO_CLOSE_TODO);
  }
  if (context.anchor) {
    todos.push(DROPDOWN_ANCHOR_TODO);
  }
  if (context.split) {
    todos.push(DROPDOWN_SPLIT_TODO);
  }
  if (context.datepicker) {
    todos.push(DROPDOWN_DATEPICKER_TODO);
  }
  if (context.richMenu) {
    todos.push(DROPDOWN_RICH_MENU_TODO);
  }
  if (context.customPositioning) {
    todos.push(DROPDOWN_CUSTOM_POSITIONING_TODO);
  }
  if (context.customMenuClasses) {
    todos.push(DROPDOWN_CUSTOM_MENU_CLASSES_TODO);
  }
  if (context.unsupportedItemHost) {
    todos.push(DROPDOWN_UNSUPPORTED_ITEM_HOST_TODO);
  }
  if (context.iconOnlyMissingAccessibleName) {
    todos.push(DROPDOWN_ICON_ONLY_ACCESSIBLE_NAME_TODO);
  }
  if (context.btnLinkToggle) {
    todos.push(DROPDOWN_BTN_LINK_TOGGLE_TODO);
  }
  if (context.programmaticApi) {
    todos.push(DROPDOWN_PROGRAMMATIC_API_TODO);
  }

  editTemplateTodos(element, todos, edits);
}
