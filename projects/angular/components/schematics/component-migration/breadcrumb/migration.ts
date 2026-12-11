import { BindingType, TmplAstElement, TmplAstText } from '@angular/compiler';
import { editStandaloneComponentImports } from '../shared/component-imports';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  ClassAttribute,
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findBoundAttribute,
  findClassBinding,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getDescendantElements,
  getStaticClassTokens,
  hasDynamicClassBinding,
  insertStartTagAttributes,
  removeTextAttribute,
  replaceElement,
  TemplateEdit,
  TemplateElementMatch,
  visitTemplateNodes
} from '../shared/template-edits';
import { editTemplateTodos, MigrationTodo } from '../shared/todo-comments';
import {
  ComponentMigrationDefinition,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { migrateBreadcrumbStyle } from './steps/styles';

const BREADCRUMB_MODULE = '@design-factory/angular/breadcrumb';
const IMPORT_BREADCRUMB: StandaloneImportRequirement = { moduleName: BREADCRUMB_MODULE, symbolName: 'DfBreadcrumb' };
const IMPORT_ITEM: StandaloneImportRequirement = { moduleName: BREADCRUMB_MODULE, symbolName: 'DfBreadcrumbItem' };
const IMPORT_LINK: StandaloneImportRequirement = { moduleName: BREADCRUMB_MODULE, symbolName: 'DfBreadcrumbLink' };

const CONTAINER_CLASS = 'breadcrumb';
const SIZE_CLASSES = ['breadcrumb-sm', 'breadcrumb-lg'];
const ITEM_CLASS = 'breadcrumb-item';
const ACTIVE_CLASS = 'active';
const BACK_ARROW_CLASS = 'df-breadcrumb-icon';
const ITEM_ICON_CLASS = 'df-breadcrumb-item-icon';
const DISABLED_CLASS = 'disabled';

const REVIEW_TODO: MigrationTodo = {
  code: 'breadcrumb.review',
  message:
    'This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior.'
};
const PREVIOUS_LEVEL_TODO: MigrationTodo = {
  code: 'breadcrumb.previous-level',
  marker: 'human',
  message:
    'Legacy "Previous Level" back-arrow item was removed. df-breadcrumb renders the mobile back-arrow automatically via dfBreadcrumbLink; verify the behavior.'
};
const SIZE_VARIANT_TODO: MigrationTodo = {
  code: 'breadcrumb.size-variant',
  marker: 'human',
  message: 'Legacy breadcrumb-sm/breadcrumb-lg has no equivalent; size variants were removed.'
};
const ARIA_LABEL_TODO: MigrationTodo = {
  code: 'breadcrumb.aria-label',
  marker: 'human',
  message: 'Confirm the breadcrumb accessible name (aria-label).'
};
const NAV_ATTRIBUTES_TODO: MigrationTodo = {
  code: 'breadcrumb.nav-attributes',
  marker: 'human',
  message:
    'The surrounding nav has attributes, bindings, directives, references, or event handlers and was preserved. Review its navigation landmark and move any applicable metadata to df-breadcrumb.'
};
const DYNAMIC_STRUCTURE_TODO: MigrationTodo = {
  code: 'breadcrumb.dynamic-structure',
  marker: 'human',
  message:
    'Breadcrumb uses dynamic or generated items (@for/@if/structural directives). Migrate to df-breadcrumb manually; see guide.'
};
const DYNAMIC_CURRENT_PAGE_TODO: MigrationTodo = {
  code: 'breadcrumb.dynamic-current-page',
  marker: 'human',
  message:
    'Breadcrumb has dynamic items; the last df-breadcrumb-item is detected as the current page automatically. Verify current-page logic and item order.'
};
const DYNAMIC_ACTIVE_TODO: MigrationTodo = {
  code: 'breadcrumb.dynamic-active',
  marker: 'human',
  message:
    'Active state is dynamic ([ngClass]/[class]). The last df-breadcrumb-item is detected as the current page automatically; remove the redundant active-related part of the binding.'
};
const NON_NAVIGATION_TODO: MigrationTodo = {
  code: 'breadcrumb.non-navigation',
  marker: 'human',
  message:
    'This breadcrumb markup is used for non-navigation (e.g. a stepper with disabled items). df-breadcrumb has no step/disabled semantics; reassess manually.'
};
const INDIRECT_IMPORTS_TODO: MigrationTodo = {
  code: 'breadcrumb.indirect-component-imports',
  message:
    'Component imports use an indirect value. Add DfBreadcrumb, DfBreadcrumbItem, and DfBreadcrumbLink after verifying that imports value.'
};

/** Matches `breadcrumb` as a whole class-name token inside a bound/interpolated class expression's source text. */
const CONTAINER_CLASS_TOKEN_PATTERN = new RegExp(`(^|[^\\w-])${CONTAINER_CLASS}([^\\w-]|$)`);

/** True when the element has a `[class]`/`[ngClass]`/interpolated `class` binding whose source references the token. */
function hasBoundClassContainingToken(element: TmplAstElement): boolean {
  return element.inputs.some((input) => {
    if (input.type === BindingType.Class) {
      // `[class.breadcrumb]="expr"` toggles exactly the `breadcrumb` class.
      return input.name === CONTAINER_CLASS;
    }
    if (input.name !== 'class' && input.name !== 'ngClass') {
      return false;
    }
    return CONTAINER_CLASS_TOKEN_PATTERN.test(input.valueSpan?.toString() ?? '');
  });
}

function isLegacyBreadcrumbList(element: TmplAstElement): boolean {
  if (element.name !== 'ul' && element.name !== 'ol') {
    return false;
  }
  return getStaticClassTokens(element).includes(CONTAINER_CLASS) || hasBoundClassContainingToken(element);
}

function getBreadcrumbCandidates(template: string): TemplateElementMatch[] {
  return findTemplateElementsWithAncestors(template, isLegacyBreadcrumbList);
}

/** Collect all `<li class="breadcrumb-item">` elements, including those inside control-flow blocks. */
function getAllBreadcrumbItems(list: TmplAstElement): TmplAstElement[] {
  const items: TmplAstElement[] = [];
  visitTemplateNodes(list.children, (node) => {
    if (node instanceof TmplAstElement && node.name === 'li' && getStaticClassTokens(node).includes(ITEM_CLASS)) {
      items.push(node);
    }
  });
  return items;
}

/** True when the list holds anything other than `<li>` items and whitespace (e.g. `@for`, `*ngIf`). */
function hasNonItemChildren(list: TmplAstElement): boolean {
  return list.children.some((node) => {
    if (node instanceof TmplAstElement) {
      return node.name !== 'li';
    }
    if (node instanceof TmplAstText) {
      return node.value.trim() !== '';
    }
    return true;
  });
}

function needsPartialMigration(list: TmplAstElement, items: TmplAstElement[]): boolean {
  return hasNonItemChildren(list) || items.some((item) => hasDynamicClassBinding(item));
}

function hasDisabledState(element: TmplAstElement): boolean {
  return (
    getStaticClassTokens(element).includes(DISABLED_CLASS) ||
    element.inputs.some((input) => input.type === BindingType.Class && input.name === DISABLED_CLASS)
  );
}

function getSkipTodo(list: TmplAstElement, items: TmplAstElement[]): MigrationTodo | null {
  if (items.some((item) => hasDisabledState(item))) {
    return NON_NAVIGATION_TODO;
  }
  if (hasDynamicClassBinding(list)) {
    return DYNAMIC_STRUCTURE_TODO;
  }
  return null;
}

function isPreviousLevelItem(item: TmplAstElement): boolean {
  return getDescendantElements(item).some(
    (element) => element.name === 'a' && getStaticClassTokens(element).includes(BACK_ARROW_CLASS)
  );
}

/** True when the item has a dynamic class binding other than a bare `[class.active]` (already handled by `migrateItem`). */
function hasNonActiveDynamicClassBinding(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'ngClass') ||
    element.inputs.some((input) => {
      if (input.name === 'class' || input.name === 'ngClass') {
        return true;
      }
      return input.type === BindingType.Class && input.name !== ACTIVE_CLASS;
    })
  );
}

type AriaLabelResolution =
  { kind: 'static'; value: string; needsTodo: boolean } | { kind: 'bound'; attribute: ClassAttribute };

function getAttributeSourceText(attribute: ClassAttribute): string {
  const content = attribute.sourceSpan.start.file.content;
  return content.slice(attribute.sourceSpan.start.offset, attribute.sourceSpan.end.offset);
}

/**
 * Resolve the accessible name, preferring an explicit static `aria-label` on the `<nav>` or list,
 * then a bound `[aria-label]`/`[attr.aria-label]` binding (e.g. `... | translate`), which is moved
 * verbatim to avoid losing the original expression.
 */
function resolveAriaLabel(nav: TmplAstElement | undefined, list: TmplAstElement): AriaLabelResolution {
  const navText = nav && findTextAttribute(nav, 'aria-label')?.value;
  const listText = findTextAttribute(list, 'aria-label')?.value;
  const staticValue = navText || listText;
  if (staticValue) {
    return { kind: 'static', value: staticValue, needsTodo: false };
  }

  const boundAttribute = (nav && findBoundAttribute(nav, 'aria-label')) ?? findBoundAttribute(list, 'aria-label');
  if (boundAttribute) {
    return { kind: 'bound', attribute: boundAttribute };
  }

  return { kind: 'static', value: 'Breadcrumb', needsTodo: true };
}

/** A `<nav>` can be unwrapped only when it wraps this list and nothing else meaningful. */
function isUnwrappableNav(
  nav: TmplAstElement | undefined,
  list: TmplAstElement
): nav is TmplAstElement & { endSourceSpan: NonNullable<TmplAstElement['endSourceSpan']> } {
  if (!nav || nav.name !== 'nav' || !nav.endSourceSpan || !hasOnlyMigratableNavMetadata(nav)) {
    return false;
  }
  return nav.children.every((node) => node === list || (node instanceof TmplAstText && node.value.trim() === ''));
}

function hasOnlyMigratableNavMetadata(nav: TmplAstElement): boolean {
  return (
    nav.attributes.every((attribute) => attribute.name === 'aria-label') &&
    nav.inputs.every((input) => input.name === 'aria-label') &&
    nav.outputs.length === 0 &&
    nav.references.length === 0 &&
    !nav.i18n
  );
}

function migrateListContainer(list: TmplAstElement, ariaLabel: AriaLabelResolution, edits: TemplateEdit[]) {
  editStartTagName(list, 'df-breadcrumb', edits);
  editEndTagName(list, 'df-breadcrumb', edits);
  editStaticClassTokens(list, new Set([CONTAINER_CLASS, ...SIZE_CLASSES]), edits);
  const alreadyHasAriaLabel = !!findTextAttribute(list, 'aria-label') || !!findBoundAttribute(list, 'aria-label');
  if (alreadyHasAriaLabel) {
    return;
  }
  const attributeText =
    ariaLabel.kind === 'bound' ? getAttributeSourceText(ariaLabel.attribute) : `aria-label="${ariaLabel.value}"`;
  insertStartTagAttributes(list, [attributeText], edits);
}

function migrateAnchors(item: TmplAstElement, edits: TemplateEdit[]): boolean {
  let addedLink = false;
  for (const anchor of getDescendantElements(item)) {
    if (anchor.name === 'a' && !findTextAttribute(anchor, 'dfBreadcrumbLink')) {
      insertStartTagAttributes(anchor, ['dfBreadcrumbLink'], edits);
      addedLink = true;
    }
  }
  return addedLink;
}

function stripItemIcons(item: TmplAstElement, edits: TemplateEdit[]) {
  for (const element of getDescendantElements(item)) {
    if (getStaticClassTokens(element).includes(ITEM_ICON_CLASS)) {
      editStaticClassTokens(element, new Set([ITEM_ICON_CLASS]), edits);
    }
  }
}

function migrateItem(item: TmplAstElement, edits: TemplateEdit[]): boolean {
  editStartTagName(item, 'df-breadcrumb-item', edits);
  editEndTagName(item, 'df-breadcrumb-item', edits);
  // `active`/`aria-current` are legacy current-page markers with no meaning on df-breadcrumb-item
  // (current page is detected automatically by position), so they are always stripped, even when
  // the schematic cannot statically prove this item is the last one.
  editStaticClassTokens(item, new Set([ITEM_CLASS, ACTIVE_CLASS]), edits);
  const ariaCurrent = findTextAttribute(item, 'aria-current');
  if (ariaCurrent) {
    edits.push(removeTextAttribute(ariaCurrent));
  }
  // `[class.active]="expr"` toggles exactly and only the `active` class, so it is safe to remove
  // entirely (unlike `[ngClass]`/`[class]`, which may mix `active` with unrelated classes and
  // can't be safely rewritten without evaluating an arbitrary expression).
  const activeBinding = findClassBinding(item, ACTIVE_CLASS);
  if (activeBinding) {
    edits.push(removeTextAttribute(activeBinding));
  }
  const addedLink = migrateAnchors(item, edits);
  stripItemIcons(item, edits);
  return addedLink;
}

function migrateCandidate(candidate: TemplateElementMatch, edits: TemplateEdit[]): StandaloneImportRequirement[] {
  const list = candidate.element;
  const allItems = getAllBreadcrumbItems(list);

  const skipTodo = getSkipTodo(list, allItems);
  if (skipTodo) {
    editTemplateTodos(list, [skipTodo], edits);
    return [];
  }

  const isPartial = needsPartialMigration(list, allItems);

  const nav = candidate.ancestors[candidate.ancestors.length - 1];
  const unwrapNav = isUnwrappableNav(nav, list);
  const ariaLabel = resolveAriaLabel(unwrapNav ? nav : undefined, list);
  const ariaLabelTodo = ariaLabel.kind === 'static' && ariaLabel.needsTodo;
  const sized = getStaticClassTokens(list).some((token) => SIZE_CLASSES.includes(token));

  const todos: MigrationTodo[] = [REVIEW_TODO];
  let droppedPreviousLevel = false;
  let addedLink = false;

  for (const item of allItems) {
    if (isPreviousLevelItem(item)) {
      edits.push(replaceElement(item, ''));
      droppedPreviousLevel = true;
      continue;
    }
    addedLink = migrateItem(item, edits) || addedLink;

    if (hasNonActiveDynamicClassBinding(item)) {
      editTemplateTodos(item, [DYNAMIC_ACTIVE_TODO], edits);
    }
  }

  if (unwrapNav) {
    edits.push({ start: nav.startSourceSpan.start.offset, end: nav.startSourceSpan.end.offset, text: '' });
    edits.push({ start: nav.endSourceSpan.start.offset, end: nav.endSourceSpan.end.offset, text: '' });
  }
  migrateListContainer(list, ariaLabel, edits);

  if (sized) {
    todos.push(SIZE_VARIANT_TODO);
  }
  if (droppedPreviousLevel) {
    todos.push(PREVIOUS_LEVEL_TODO);
  }
  if (isPartial) {
    todos.push(DYNAMIC_CURRENT_PAGE_TODO);
  }
  if (ariaLabelTodo || (nav?.name === 'nav' && !unwrapNav)) {
    todos.push(ARIA_LABEL_TODO);
  }
  if (nav?.name === 'nav' && !unwrapNav && !hasOnlyMigratableNavMetadata(nav)) {
    todos.push(NAV_ATTRIBUTES_TODO);
  }
  editTemplateTodos(list, todos, edits);

  const imports = [IMPORT_BREADCRUMB, IMPORT_ITEM];
  if (addedLink) {
    imports.push(IMPORT_LINK);
  }
  return imports;
}

function migrateBreadcrumbTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  for (const candidate of getBreadcrumbCandidates(template)) {
    standaloneImports.push(...migrateCandidate(candidate, edits));
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export const breadcrumbMigration: ComponentMigrationDefinition = {
  id: 'breadcrumb',
  countLegacyTemplateUsages: (template) => getBreadcrumbCandidates(template).length,
  migrateTemplate: migrateBreadcrumbTemplate,
  migrateStyle: migrateBreadcrumbStyle,
  migrateSourceFile: (context) =>
    editStandaloneComponentImports(context, BREADCRUMB_MODULE, { indirectComponentImportsTodo: INDIRECT_IMPORTS_TODO })
};
