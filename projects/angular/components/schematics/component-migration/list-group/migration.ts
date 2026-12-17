import { TmplAstElement } from '@angular/compiler';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  editInterpolatedClassTokens,
  editStaticClassTokens,
  findTextAttribute,
  getDescendantElements,
  getStaticClassTokens,
  getStaticOrInterpolatedClassTokens,
  isInterpolatedClassAttribute,
  removeTextAttribute,
  TemplateEdit
} from '../shared/template-edits';
import { editTemplateTodos, MigrationTodo } from '../shared/todo-comments';
import { editStandaloneComponentImports } from '../shared/component-imports';
import {
  ComponentMigrationDefinition,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import {
  classifyListGroup,
  getAllListGroups,
  getExternalItemHosts,
  getGroupItems,
  getItemKind,
  getOrphanListGroupItems,
  getOutermostListGroups,
  GROUP_CLASS,
  ITEM_CLASS,
  isLegacyItem,
  ListGroupItemDecision,
  ListGroupItemKind
} from './steps/classification';
import { hasRichContent, migrateStructuredItem, StructuredPart, STRUCTURED_CONTENT_TODO } from './steps/structured';
import { isSkipLinksGroup, SKIP_LINKS_TODO } from './steps/skip-links';
import { migrateListGroupStyle } from './steps/styles';
import { formatListGroupSourceEdits, insertListGroupAttributes, pushListGroupStartTagEdits } from './steps/formatting';
import {
  DYNAMIC_ACTIVE_TODO,
  hasDynamicActiveState,
  hasStaticActiveState,
  hasStaticDisabledState,
  migrateInteractiveItemStates,
  STATIC_ACTIVE_TODO,
  STATIC_DISABLED_TODO
} from './steps/states';

const LIST_GROUP_MODULE = '@design-factory/angular/list-group';
const IMPORT_GROUP: StandaloneImportRequirement = { moduleName: LIST_GROUP_MODULE, symbolName: 'DfListGroup' };
const ITEM_IMPORTS: Partial<Record<ListGroupItemKind, StandaloneImportRequirement>> = {
  static: { moduleName: LIST_GROUP_MODULE, symbolName: 'DfListGroupItem' },
  button: { moduleName: LIST_GROUP_MODULE, symbolName: 'DfListGroupItemButton' },
  link: { moduleName: LIST_GROUP_MODULE, symbolName: 'DfListGroupItemLink' }
};
const PART_IMPORT_SYMBOLS: Record<StructuredPart, string> = {
  content: 'DfListGroupItemContent',
  title: 'DfListGroupItemTitle',
  description: 'DfListGroupItemDescription',
  trailing: 'DfListGroupItemTrailing'
};
const INDIRECT_IMPORTS_TODO: MigrationTodo = {
  code: 'list-group.indirect-component-imports',
  message:
    'Component imports use an indirect value. Add DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink, and the DfListGroupItemContent/Title/Description/Trailing parts as needed after verifying that imports value.'
};

const FLUSH_CLASS = 'list-group-flush';
const SIZE_CLASSES = ['df-list-group-sm', 'df-list-group-lg'];
const ITEM_ACTION_CLASS = 'list-group-item-action';
const UTILITY_OVERRIDE_CLASSES = new Set(['px-0', 'p-0', 'border-0', 'rounded-0']);
const NESTED_INTERACTIVE_ELEMENTS = new Set(['button', 'a', 'input', 'select', 'textarea']);

const REVIEW_TODO: MigrationTodo = {
  code: 'list-group.review',
  message:
    'This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated.'
};
const ORPHAN_ITEM_TODO: MigrationTodo = {
  code: 'list-group.orphan-item',
  message:
    'This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide.'
};
const EXTERNAL_ITEMS_TODO: MigrationTodo = {
  code: 'list-group.external-items',
  message:
    'This list group child may render list-group-item markup from another template. Legacy items there lost their styling when the group was migrated: check that template and migrate its items; see guide.'
};
const SIZE_VARIANT_TODO: MigrationTodo = {
  code: 'list-group.size-variant',
  marker: 'human',
  message: 'Legacy df-list-group-sm/df-list-group-lg has no equivalent; size variants were removed.'
};
const UTILITY_OVERRIDES_TODO: MigrationTodo = {
  code: 'list-group.utility-overrides',
  message:
    'Spacing/border utilities (px-0, p-0, border-0, rounded-0) were kept on the list group or its items. Verify they are still needed with dfListGroup, and prefer borderless where applicable.'
};
const NESTED_INTERACTIVE_TODO: MigrationTodo = {
  code: 'list-group.nested-interactive',
  message:
    'This item is now a native button or link host and contains interactive elements. Nested interactive content is invalid; restructure the row.'
};

const UNSUPPORTED_ITEM_TODOS: Partial<Record<ListGroupItemKind, MigrationTodo>> = {
  'placeholder-link': {
    code: 'list-group.placeholder-link',
    message:
      'This link has no real href/routerLink. Replace it with a button[dfListGroupItem] (or add a real destination) and migrate the item manually.'
  },
  'clickable-row': {
    code: 'list-group.clickable-row',
    message:
      'This row has click/role/tabindex behavior on a non-interactive element. Move the action to a button inside the row or use a button[dfListGroupItem], then migrate the item manually.'
  },
  'dynamic-classes': {
    code: 'list-group.dynamic-classes',
    message:
      'This item classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroupItem; see guide.'
  },
  'form-row': {
    code: 'list-group.form-rows',
    message:
      'This item contains form controls (checkbox/radio). dfListGroupItem has no form-row support: migrate it when the intent is clear (see guide), otherwise leave this TODO.'
  },
  'contextual-color': {
    code: 'list-group.contextual-color',
    marker: 'human',
    message:
      'Contextual list-group-item-* colors have no dfListGroupItem equivalent. Reassess the design and migrate manually.'
  },
  keyboard: {
    code: 'list-group.keyboard',
    message:
      'This item has custom keyboard handling or tabindex. Verify keyboard behavior, then migrate it when the intent is clear (see guide), otherwise leave this TODO.'
  },
  'nested-item': {
    code: 'list-group.nested-item',
    message:
      'This list-group-item is nested inside another list group item and was kept. It usually only borrows item padding or borders: remove the class or replace it with utilities. Leave this TODO if the intent is unclear; see guide.'
  },
  'custom-host': {
    code: 'list-group.custom-item-host',
    message:
      'dfListGroupItem only supports li, div, a and button hosts, so this list-group-item was kept. Wrap it in an li or div with dfListGroupItem and remove the legacy class. Leave this TODO if the host styles itself or CSS targets this element; see guide.'
  }
};

function hasUtilityOverrides(element: TmplAstElement): boolean {
  return getStaticOrInterpolatedClassTokens(element).some((token) => UTILITY_OVERRIDE_CLASSES.has(token));
}

function isConvertibleItem(kind: ListGroupItemKind): kind is 'static' | 'button' | 'link' {
  return kind === 'static' || kind === 'button' || kind === 'link';
}

function migrateItem(
  { element, kind }: ListGroupItemDecision,
  edits: TemplateEdit[],
  extraTodos: MigrationTodo[] = []
): StandaloneImportRequirement[] {
  const todos: MigrationTodo[] = [...extraTodos];
  const requirements: StandaloneImportRequirement[] = [];

  if (isConvertibleItem(kind)) {
    requirements.push(ITEM_IMPORTS[kind]!);
    const removedClasses = new Set([ITEM_CLASS, ITEM_ACTION_CLASS]);
    const attributes = ['dfListGroupItem'];
    const tagEdits: TemplateEdit[] = [];

    if (kind === 'static') {
      if (hasStaticActiveState(element)) {
        todos.push(STATIC_ACTIVE_TODO);
      }
      if (hasStaticDisabledState(element)) {
        todos.push(STATIC_DISABLED_TODO);
      }
    } else {
      const states = migrateInteractiveItemStates(element, kind, tagEdits);
      states.removedClasses.forEach((className) => removedClasses.add(className));
      attributes.push(...states.attributes);
      todos.push(...states.todos);
      if (kind === 'button') {
        const type = findTextAttribute(element, 'type');
        if (type?.value === 'button') {
          tagEdits.push(removeTextAttribute(type));
        }
      }
      if (getDescendantElements(element).some((child) => NESTED_INTERACTIVE_ELEMENTS.has(child.name))) {
        todos.push(NESTED_INTERACTIVE_TODO);
      }
    }

    // A nested item keeps its markup and gets its own TODO, so the row content must not be rewritten. The same applies
    // to an interpolated class, since its row layout classes cannot be read reliably.
    const hasNestedItem = getDescendantElements(element).some(isLegacyItem);
    const hasInterpolatedClass = element.inputs.some(isInterpolatedClassAttribute);
    const structured = hasNestedItem || hasInterpolatedClass ? null : migrateStructuredItem(element, kind);
    if (structured) {
      structured.removedClasses.forEach((className) => removedClasses.add(className));
      edits.push({
        start: element.startSourceSpan.end.offset,
        end: element.endSourceSpan?.start.offset ?? element.sourceSpan.end.offset,
        text: structured.innerSource
      });
      requirements.push(
        ...structured.parts.map((name) => ({ moduleName: LIST_GROUP_MODULE, symbolName: PART_IMPORT_SYMBOLS[name] }))
      );
    } else if (hasRichContent(element)) {
      todos.push(STRUCTURED_CONTENT_TODO);
    }

    editStaticClassTokens(element, removedClasses, tagEdits);
    editInterpolatedClassTokens(element, removedClasses, tagEdits);
    insertListGroupAttributes(element, attributes, tagEdits);
    pushListGroupStartTagEdits(element, tagEdits, edits);
  } else {
    const todo = UNSUPPORTED_ITEM_TODOS[kind];
    if (todo) {
      todos.push(todo);
    }
    if (kind === 'dynamic-classes' && hasDynamicActiveState(element)) {
      todos.push(DYNAMIC_ACTIVE_TODO);
    }
  }

  editTemplateTodos(element, todos, edits);
  return requirements;
}

function migrateGroup(
  group: TmplAstElement,
  items: ListGroupItemDecision[],
  edits: TemplateEdit[],
  skipLinks: boolean
): StandaloneImportRequirement[] {
  const classTokens = getStaticClassTokens(group);
  const todos: MigrationTodo[] = [REVIEW_TODO];

  const tagEdits: TemplateEdit[] = [];
  editStaticClassTokens(group, new Set([GROUP_CLASS, FLUSH_CLASS, ...SIZE_CLASSES]), tagEdits);
  insertListGroupAttributes(
    group,
    classTokens.includes(FLUSH_CLASS) ? ['dfListGroup', 'borderless'] : ['dfListGroup'],
    tagEdits
  );
  pushListGroupStartTagEdits(group, tagEdits, edits);

  if (classTokens.some((token) => SIZE_CLASSES.includes(token))) {
    todos.push(SIZE_VARIANT_TODO);
  }
  if (hasUtilityOverrides(group) || items.some(({ element }) => hasUtilityOverrides(element))) {
    todos.push(UTILITY_OVERRIDES_TODO);
  }
  if (skipLinks) {
    todos.push(SKIP_LINKS_TODO);
  }
  editTemplateTodos(group, todos, edits);
  for (const host of getExternalItemHosts(group)) {
    editTemplateTodos(host, [EXTERNAL_ITEMS_TODO], edits);
  }

  return [IMPORT_GROUP, ...items.flatMap((item) => migrateItem(item, edits))];
}

/**
 * An item outside any group in this template is migrated like a group item, together with the items nested inside it.
 * Its group is usually in a parent template, so a TODO asks to migrate that group too.
 */
function migrateOrphanItem(orphan: TmplAstElement, edits: TemplateEdit[]): StandaloneImportRequirement[] {
  const items = [orphan, ...getGroupItems(orphan)];
  return items.flatMap((element) => {
    const todos: MigrationTodo[] = [];
    if (element === orphan) {
      todos.push(ORPHAN_ITEM_TODO);
      if (hasUtilityOverrides(orphan)) {
        todos.push(UTILITY_OVERRIDES_TODO);
      }
    }
    return migrateItem({ element, kind: getItemKind(element, items) }, edits, todos);
  });
}

function migrateListGroupTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  for (const { element, ancestors } of getAllListGroups(template)) {
    const classification = classifyListGroup(element);
    if (classification.kind === 'skip') {
      editTemplateTodos(element, [classification.todo], edits);
    } else {
      standaloneImports.push(
        ...migrateGroup(element, classification.items, edits, isSkipLinksGroup(element, ancestors))
      );
    }
  }
  for (const orphan of getOrphanListGroupItems(template)) {
    standaloneImports.push(...migrateOrphanItem(orphan, edits));
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export const listGroupMigration: ComponentMigrationDefinition = {
  id: 'list-group',
  countLegacyTemplateUsages: (template) =>
    getOutermostListGroups(template).length + getOrphanListGroupItems(template).length,
  migrateTemplate: migrateListGroupTemplate,
  migrateStyle: migrateListGroupStyle,
  migrateSourceFile: (context) =>
    formatListGroupSourceEdits(
      context.sourceFile,
      editStandaloneComponentImports(context, LIST_GROUP_MODULE, {
        indirectComponentImportsTodo: INDIRECT_IMPORTS_TODO
      })
    )
};
