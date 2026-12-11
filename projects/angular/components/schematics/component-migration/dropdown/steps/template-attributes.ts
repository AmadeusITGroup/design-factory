import { TmplAstElement } from '@angular/compiler';
import { TemplateEdit } from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';
import { hasMigratableMenuContent } from './template-items';
import {
  editMenu,
  getMenuTodoContext,
  hasDatepickerMenuContent,
  hasEmptyMenuContent,
  hasRichMenuContent
} from './template-menu';
import { editToggle, hasSplitPattern } from './template-toggle';
import { editDropdownTemplateTodos } from './template-todos';
import {
  getDescendantElements,
  hasNgbDropdown,
  hasNgbDropdownAnchor,
  hasNgbDropdownMenu,
  hasNgbDropdownToggle
} from './template-helpers';
import {
  DropdownTemplateContext,
  editWrapper,
  getDropdownReferenceName,
  getMovedWrapperAttributes,
  getUnsupportedWrapperTodos
} from './template-wrapper';

export interface DropdownTemplateEditResult {
  migrated: boolean;
  standaloneImports: StandaloneImportRequirement[];
}

export function editDropdownWrapper(
  wrapper: TmplAstElement,
  context: DropdownTemplateContext,
  edits: TemplateEdit[]
): DropdownTemplateEditResult {
  const descendants = getDescendantElements(wrapper);
  const toggles = descendants.filter(hasNgbDropdownToggle);
  const menus = descendants.filter(hasNgbDropdownMenu);
  const [menu] = menus;
  const hasAnchor = descendants.some(hasNgbDropdownAnchor);
  const split = toggles.some((toggle) => hasSplitPattern(toggle, wrapper));
  const nestedDropdown = descendants.some(hasNgbDropdown);
  const wrapperTodos = getUnsupportedWrapperTodos(wrapper);
  const hasDatepickerMenu = !!menu && hasDatepickerMenuContent(menu);
  const unsupportedMenu =
    !!menu && !hasEmptyMenuContent(menu) && !hasRichMenuContent(menu) && !hasMigratableMenuContent(menu);
  const unsupportedStructure =
    toggles.length !== 1 ||
    menus.length !== 1 ||
    hasAnchor ||
    split ||
    nestedDropdown ||
    hasDatepickerMenu ||
    unsupportedMenu;

  if (unsupportedStructure) {
    editDropdownTemplateTodos(wrapper, edits, {
      ...wrapperTodos,
      ...(menu ? getMenuTodoContext(menu) : {}),
      structure: unsupportedStructure,
      anchor: hasAnchor,
      split,
      datepicker: hasDatepickerMenu
    });
    return { migrated: false, standaloneImports: [] };
  }

  const [toggle] = toggles;
  const referenceName = getDropdownReferenceName(wrapper, context);
  const standaloneImports: StandaloneImportRequirement[] = [];
  const toggleResult = editToggle(toggle, referenceName, edits);
  const movedWrapperAttributes = getMovedWrapperAttributes(wrapper, menu);
  const menuResult = editMenu(menu, referenceName, movedWrapperAttributes, edits);

  standaloneImports.push(...toggleResult.imports, ...menuResult.imports);
  editWrapper(wrapper, edits);

  editDropdownTemplateTodos(wrapper, edits, {
    ...wrapperTodos,
    ...menuResult.todos,
    migrated: true
  });

  return { migrated: true, standaloneImports };
}

export function countDropdownWrapperUsage(element: TmplAstElement): boolean {
  return hasNgbDropdown(element);
}
