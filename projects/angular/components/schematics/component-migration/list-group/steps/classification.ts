import { BindingType, ParseSourceSpan, TmplAstContent, TmplAstElement, TmplAstTemplate } from '@angular/compiler';
import {
  findBoundAttribute,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getDescendantElements,
  getStaticClassTokens,
  hasDynamicClassBinding,
  isInterpolatedClassAttribute,
  TemplateElementMatch,
  visitTemplateNodes
} from '../../shared/template-edits';
import { MigrationTodo } from '../../shared/todo-comments';

export const GROUP_CLASS = 'list-group';
export const ITEM_CLASS = 'list-group-item';

/** Matches a whole class-name token, so `list-group-item` and `list-group-flush` do not match `list-group`. */
function classTokenPattern(token: string): RegExp {
  return new RegExp(`(^|[^\\w-])${token}([^\\w-]|$)`);
}
const GROUP_CLASS_TOKEN_PATTERN = classTokenPattern(GROUP_CLASS);
const ITEM_CLASS_TOKEN_PATTERN = classTokenPattern(ITEM_CLASS);
const CONTEXTUAL_ITEM_CLASS_PATTERN = /^list-group-item-(primary|secondary|success|danger|warning|info|light|dark)$/;
const LAYOUT_CLASS_PATTERN = /^list-group-(horizontal(-(sm|md|lg|xl|xxl))?|numbered)$/;
const STATE_CLASSES = new Set(['active', 'disabled']);
const LIST_HOSTS = new Set(['ul', 'ol', 'div']);
/** Hosts matched by the dfListGroupItem directives. */
const ITEM_HOSTS = new Set(['li', 'div', 'a', 'button']);

export const DYNAMIC_CLASSES_TODO: MigrationTodo = {
  code: 'list-group.dynamic-classes',
  message:
    'The list group classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroup; see guide.'
};
const LISTBOX_TODO: MigrationTodo = {
  code: 'list-group.listbox',
  marker: 'human',
  message:
    'This list group is used as a listbox (role="listbox"/aria-selected). dfListGroup has no selection semantics; migrate manually or use a dedicated selection component.'
};
const CUSTOM_HOST_TODO: MigrationTodo = {
  code: 'list-group.custom-host',
  message:
    'The list-group class is applied to a host that is not a ul, ol, or div (custom element, tree, virtual scroll). dfListGroup only supports native list hosts: migrate when the intent is clear (see guide), otherwise leave this TODO.'
};
const LAYOUT_VARIANT_TODO: MigrationTodo = {
  code: 'list-group.layout-variant',
  marker: 'human',
  message:
    'Horizontal or numbered list groups have no dfListGroup equivalent. Reassess the layout and migrate manually.'
};
const NO_ITEMS_TODO: MigrationTodo = {
  code: 'list-group.no-items',
  message:
    'This list group has no list-group-item in this template, so its items are rendered from another template (child component, ng-content, template outlet) or bound dynamically. It was kept: find the items and migrate the group and its items together; see guide.'
};

export type ListGroupItemKind =
  | 'static'
  | 'button'
  | 'link'
  | 'placeholder-link'
  | 'clickable-row'
  | 'form-row'
  | 'contextual-color'
  | 'keyboard'
  | 'dynamic-classes'
  | 'nested-item'
  | 'custom-host';

export interface ListGroupItemDecision {
  element: TmplAstElement;
  kind: ListGroupItemKind;
}

export type ListGroupClassification =
  { kind: 'skip'; todo: MigrationTodo } | { kind: 'migrate'; items: ListGroupItemDecision[] };

function hasBoundClassContainingToken(element: TmplAstElement, token: string, pattern: RegExp): boolean {
  return element.inputs.some((input) => {
    if (input.type === BindingType.Class) {
      return input.name === token;
    }
    if (input.name !== 'class' && input.name !== 'ngClass') {
      return false;
    }
    return pattern.test(input.valueSpan?.toString() ?? '');
  });
}

/** Layout tokens are matched too, so a numbered or horizontal group without the `list-group` class is still flagged. */
export function isLegacyListGroup(element: TmplAstElement): boolean {
  return (
    getStaticClassTokens(element).some((token) => token === GROUP_CLASS || LAYOUT_CLASS_PATTERN.test(token)) ||
    hasBoundClassContainingToken(element, GROUP_CLASS, GROUP_CLASS_TOKEN_PATTERN)
  );
}

/** Also matches items whose class attribute is interpolated (`class="list-group-item {{ expr }}"`) or bound. */
export function isLegacyItem(element: TmplAstElement): boolean {
  return (
    getStaticClassTokens(element).includes(ITEM_CLASS) ||
    hasBoundClassContainingToken(element, ITEM_CLASS, ITEM_CLASS_TOKEN_PATTERN)
  );
}

/**
 * Items outside any legacy or migrated group, usually rendered by a child component inside a parent group. Items inside
 * another legacy or migrated item are left out: they are handled with that item. Items under `dfListGroup` already have
 * their own TODO from the group migration.
 */
export function getOrphanListGroupItems(template: string): TmplAstElement[] {
  return findTemplateElementsWithAncestors(template, isLegacyItem)
    .filter(
      ({ ancestors }) =>
        !ancestors.some(
          (ancestor) =>
            isLegacyListGroup(ancestor) ||
            isLegacyItem(ancestor) ||
            !!findTextAttribute(ancestor, 'dfListGroup') ||
            !!findTextAttribute(ancestor, 'dfListGroupItem')
        )
    )
    .map(({ element }) => element);
}

function isTransparentGroupChild(element: TmplAstElement): boolean {
  return element.name === 'ng-container' || (element.name === 'li' && !isLegacyItem(element));
}

/**
 * Group children that may render items from another template: custom elements, `ng-content` and template outlets.
 * Children are reached through control flow, `ng-container` and plain `li` wrappers.
 */
export function getExternalItemHosts(group: TmplAstElement): { sourceSpan: ParseSourceSpan }[] {
  const hosts: { sourceSpan: ParseSourceSpan }[] = [];
  visitTemplateNodes(group.children, (node, ancestors) => {
    if (!ancestors.every(isTransparentGroupChild)) {
      return;
    }
    if (node instanceof TmplAstContent) {
      hosts.push(node);
    } else if (node instanceof TmplAstTemplate && node.templateAttrs.some((attr) => attr.name === 'ngTemplateOutlet')) {
      hosts.push(node);
    } else if (node instanceof TmplAstElement) {
      const isOutlet = node.name === 'ng-container' && !!findBoundAttribute(node, 'ngTemplateOutlet');
      const isCustomElement =
        node.name.includes('-') &&
        !node.name.startsWith('ng-') &&
        !isLegacyItem(node) &&
        !isLegacyListGroup(node) &&
        !getDescendantElements(node).some(isLegacyItem);
      if (isOutlet || isCustomElement) {
        hosts.push(node);
      }
    }
  });
  return hosts;
}

/** Returns every list group, including nested ones, so each can be classified independently. */
export function getAllListGroups(template: string): TemplateElementMatch[] {
  return findTemplateElementsWithAncestors(template, isLegacyListGroup);
}

/** Returns outermost list groups only; used for scanning. */
export function getOutermostListGroups(template: string): TemplateElementMatch[] {
  return getAllListGroups(template).filter(
    ({ ancestors }) => !ancestors.some((ancestor) => isLegacyListGroup(ancestor))
  );
}

function containsElement(outer: TmplAstElement, inner: TmplAstElement): boolean {
  return (
    outer !== inner &&
    outer.sourceSpan.start.offset <= inner.sourceSpan.start.offset &&
    inner.sourceSpan.end.offset <= outer.sourceSpan.end.offset
  );
}

/** Items that belong to this group; items of nested groups are excluded. */
export function getGroupItems(group: TmplAstElement): TmplAstElement[] {
  const descendants = getDescendantElements(group);
  const nestedGroups = descendants.filter(isLegacyListGroup);
  return descendants.filter(
    (element) => isLegacyItem(element) && !nestedGroups.some((nested) => containsElement(nested, element))
  );
}

function hasAriaSelected(element: TmplAstElement): boolean {
  return !!findTextAttribute(element, 'aria-selected') || !!findBoundAttribute(element, 'aria-selected');
}

function getGroupBlocker(group: TmplAstElement, items: TmplAstElement[]): MigrationTodo | null {
  if (hasDynamicClassBinding(group)) {
    return DYNAMIC_CLASSES_TODO;
  }
  if (findTextAttribute(group, 'role')?.value === 'listbox' || items.some(hasAriaSelected)) {
    return LISTBOX_TODO;
  }
  if (!LIST_HOSTS.has(group.name)) {
    return CUSTOM_HOST_TODO;
  }
  if (getStaticClassTokens(group).some((token) => LAYOUT_CLASS_PATTERN.test(token))) {
    return LAYOUT_VARIANT_TODO;
  }
  if (items.length === 0) {
    return NO_ITEMS_TODO;
  }
  return null;
}

function hasFormControl(item: TmplAstElement): boolean {
  return [item, ...getDescendantElements(item)].some((element) => {
    const type = findTextAttribute(element, 'type')?.value;
    return (
      (element.name === 'input' && (type === 'checkbox' || type === 'radio')) ||
      getStaticClassTokens(element).some((token) => token.startsWith('form-check'))
    );
  });
}

function hasKeyboardHandling(item: TmplAstElement): boolean {
  const staticTabindex = findTextAttribute(item, 'tabindex')?.value;
  return (
    item.outputs.some((output) => /^key(down|up|press)\b/.test(output.name)) ||
    !!findBoundAttribute(item, 'tabindex') ||
    (staticTabindex !== undefined && staticTabindex !== '-1' && staticTabindex !== '0')
  );
}

/**
 * `[class.active]` and `[class.disabled]` are handled by the state conversion, and an interpolated class attribute is
 * migrated by editing its static parts; other dynamic classes are not handled.
 */
function hasUnsupportedDynamicClasses(item: TmplAstElement): boolean {
  return (
    !!findTextAttribute(item, 'ngClass') ||
    item.inputs.some(
      (input) =>
        (input.name === 'class' && !isInterpolatedClassAttribute(input)) ||
        input.name === 'ngClass' ||
        (input.type === BindingType.Class && !STATE_CLASSES.has(input.name))
    )
  );
}

function hasRealLink(item: TmplAstElement): boolean {
  if (
    findTextAttribute(item, 'routerLink') ||
    findBoundAttribute(item, 'routerLink') ||
    findBoundAttribute(item, 'href')
  ) {
    return true;
  }
  const href = findTextAttribute(item, 'href')?.value.trim();
  return !!href && href !== '#' && !href.toLowerCase().startsWith('javascript:');
}

function isClickableRow(item: TmplAstElement): boolean {
  return (
    item.outputs.some((output) => output.name === 'click') ||
    findTextAttribute(item, 'role')?.value === 'button' ||
    !!findTextAttribute(item, 'tabindex')
  );
}

export function getItemKind(item: TmplAstElement, items: TmplAstElement[]): ListGroupItemKind {
  if (items.some((other) => containsElement(other, item))) {
    return 'nested-item';
  }
  if (!ITEM_HOSTS.has(item.name)) {
    return 'custom-host';
  }
  if (getStaticClassTokens(item).some((token) => CONTEXTUAL_ITEM_CLASS_PATTERN.test(token))) {
    return 'contextual-color';
  }
  if (hasFormControl(item)) {
    return 'form-row';
  }
  if (hasKeyboardHandling(item)) {
    return 'keyboard';
  }
  if (hasUnsupportedDynamicClasses(item)) {
    return 'dynamic-classes';
  }
  if (item.name === 'a') {
    return hasRealLink(item) ? 'link' : 'placeholder-link';
  }
  if (item.name === 'button') {
    return 'button';
  }
  return isClickableRow(item) ? 'clickable-row' : 'static';
}

export function classifyListGroup(group: TmplAstElement): ListGroupClassification {
  const items = getGroupItems(group);
  const blocker = getGroupBlocker(group, items);
  if (blocker) {
    return { kind: 'skip', todo: blocker };
  }
  return { kind: 'migrate', items: items.map((element) => ({ element, kind: getItemKind(element, items) })) };
}
