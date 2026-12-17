import { BindingType, TmplAstElement } from '@angular/compiler';
import {
  findBoundAttribute,
  findClassBinding,
  findTextAttribute,
  getStaticClassTokens,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';
import { MigrationTodo } from '../../shared/todo-comments';

const ACTIVE_CLASS = 'active';
const DISABLED_CLASS = 'disabled';
const ACTIVE_CLASS_TOKEN_PATTERN = /(^|[^\w-])active([^\w-]|$)/;

export const STATIC_ACTIVE_TODO: MigrationTodo = {
  code: 'list-group.static-active',
  message:
    'This static item has an active state, but a static dfListGroupItem has no active input. Turn the row into a button or link item and use [active] (or routerLinkActive) instead.'
};
export const STATIC_DISABLED_TODO: MigrationTodo = {
  code: 'list-group.static-disabled',
  message:
    'This static item has a disabled state, but a static dfListGroupItem has no disabled input. Turn the row into a button or link item and use disabled/[disabled], or remove the state.'
};
export const DYNAMIC_ACTIVE_TODO: MigrationTodo = {
  code: 'list-group.dynamic-active',
  message:
    'The active state of this item is set through [ngClass]/[class]. Replace it with [active] on a button or link item (or routerLinkActive="df-active" ariaCurrentWhenActive="page").'
};

export const ARIA_CURRENT_TODO: MigrationTodo = {
  code: 'list-group.aria-current',
  message:
    'aria-current is set without an active state, but dfListGroupItem owns aria-current through [active] (button: "true", link: "page"). Replace it with [active] when it marks the current item, or review the design if another token (step, location...) is required.'
};

export const ROUTER_LINK_ACTIVE_TODO: MigrationTodo = {
  code: 'list-group.router-link-active',
  message:
    'routerLinkActive is bound, so its classes were not migrated. If it applies the legacy active class, replace active with df-active and add ariaCurrentWhenActive="page".'
};

export interface ItemStateMigration {
  /** Static class tokens to remove from the item. */
  removedClasses: string[];
  /** Attributes to add to the start tag. */
  attributes: string[];
  /** TODOs to add to the item. */
  todos: MigrationTodo[];
}

function quote(expression: string): string {
  return expression.includes('"') ? `'${expression}'` : `"${expression}"`;
}

function removeAttributes(element: TmplAstElement, names: string[], edits: TemplateEdit[]) {
  for (const name of names) {
    const staticAttribute = findTextAttribute(element, name);
    if (staticAttribute) {
      edits.push(removeTextAttribute(staticAttribute));
    }
    const boundAttribute = findBoundAttribute(element, name);
    if (boundAttribute) {
      edits.push(removeTextAttribute(boundAttribute));
    }
  }
}

/** Converts a static `.name` class or a `[class.name]="x"` binding to a `name` attribute or `[name]="x"` input. */
function convertClassState(
  element: TmplAstElement,
  className: string,
  inputName: string,
  result: ItemStateMigration,
  edits: TemplateEdit[]
): boolean {
  const binding = findClassBinding(element, className);
  const isStatic = getStaticClassTokens(element).includes(className);
  if (binding) {
    edits.push(removeTextAttribute(binding));
    result.attributes.push(`[${inputName}]=${quote(binding.valueSpan?.toString() ?? '')}`);
  }
  if (isStatic) {
    result.removedClasses.push(className);
    result.attributes.push(inputName);
  }
  return !!binding || isStatic;
}

function convertRouterLinkActive(link: TmplAstElement, result: ItemStateMigration, edits: TemplateEdit[]): boolean {
  const attribute = findTextAttribute(link, 'routerLinkActive');
  const tokens = attribute?.value.split(/\s+/).filter(Boolean) ?? [];
  if (!attribute?.valueSpan || !tokens.includes(ACTIVE_CLASS)) {
    return false;
  }
  edits.push({
    start: attribute.valueSpan.start.offset,
    end: attribute.valueSpan.end.offset,
    text: tokens.map((token) => (token === ACTIVE_CLASS ? 'df-active' : token)).join(' ')
  });
  if (!findTextAttribute(link, 'ariaCurrentWhenActive') && !findBoundAttribute(link, 'ariaCurrentWhenActive')) {
    result.attributes.push('ariaCurrentWhenActive="page"');
  }
  return true;
}

/** Without an active state, maps a static current `aria-current` to `active`; other values need review. */
function convertAriaCurrent(element: TmplAstElement, result: ItemStateMigration, edits: TemplateEdit[]) {
  const staticAttribute = findTextAttribute(element, 'aria-current');
  if (findBoundAttribute(element, 'aria-current')) {
    result.todos.push(ARIA_CURRENT_TODO);
  } else if (staticAttribute) {
    const value = staticAttribute.value.trim();
    if (value === 'page' || value === 'true') {
      edits.push(removeTextAttribute(staticAttribute));
      result.attributes.push('active');
    } else if (value === 'false' || value === '') {
      edits.push(removeTextAttribute(staticAttribute));
    } else {
      result.todos.push(ARIA_CURRENT_TODO);
    }
  }
}

/** Active, `aria-current` and disabled states of a button or link item. */
export function migrateInteractiveItemStates(
  element: TmplAstElement,
  kind: 'button' | 'link',
  edits: TemplateEdit[]
): ItemStateMigration {
  const result: ItemStateMigration = { removedClasses: [], attributes: [], todos: [] };

  const hasActiveClass = convertClassState(element, ACTIVE_CLASS, 'active', result, edits);
  const hasRouterLinkActive = kind === 'link' && convertRouterLinkActive(element, result, edits);
  if (kind === 'link' && findBoundAttribute(element, 'routerLinkActive')) {
    result.todos.push(ROUTER_LINK_ACTIVE_TODO);
  }
  if (hasActiveClass || hasRouterLinkActive) {
    // `active` (or `ariaCurrentWhenActive`) owns aria-current.
    removeAttributes(element, ['aria-current'], edits);
  } else {
    convertAriaCurrent(element, result, edits);
  }

  // `[class.disabled]` is also an input named `disabled`, so only a property binding counts as native.
  const hasNativeDisabled =
    !!findTextAttribute(element, 'disabled') ||
    element.inputs.some((input) => input.type === BindingType.Property && input.name === 'disabled');
  if (kind === 'link') {
    if (convertClassState(element, DISABLED_CLASS, 'disabled', result, edits)) {
      removeAttributes(element, ['aria-disabled'], edits);
      const tabindex = findTextAttribute(element, 'tabindex');
      if (tabindex?.value === '-1') {
        edits.push(removeTextAttribute(tabindex));
      }
    }
  } else if (hasNativeDisabled) {
    // The native disabled attribute wins; the class state is redundant.
    const binding = findClassBinding(element, DISABLED_CLASS);
    if (binding) {
      edits.push(removeTextAttribute(binding));
    }
    if (getStaticClassTokens(element).includes(DISABLED_CLASS)) {
      result.removedClasses.push(DISABLED_CLASS);
    }
  } else {
    convertClassState(element, DISABLED_CLASS, 'disabled', result, edits);
  }

  return result;
}

/** A static item cannot be active; reports the legacy state so it can be reviewed. */
export function hasStaticActiveState(element: TmplAstElement): boolean {
  return getStaticClassTokens(element).includes(ACTIVE_CLASS) || !!findClassBinding(element, ACTIVE_CLASS);
}

export function hasStaticDisabledState(element: TmplAstElement): boolean {
  return getStaticClassTokens(element).includes(DISABLED_CLASS) || !!findClassBinding(element, DISABLED_CLASS);
}

/** True when `[ngClass]`/`[class]` (static or bound) mentions the `active` class. */
export function hasDynamicActiveState(element: TmplAstElement): boolean {
  const ngClass = findTextAttribute(element, 'ngClass');
  return (
    ACTIVE_CLASS_TOKEN_PATTERN.test(ngClass?.value ?? '') ||
    element.inputs.some(
      (input) =>
        (input.name === 'class' || input.name === 'ngClass') &&
        ACTIVE_CLASS_TOKEN_PATTERN.test(input.valueSpan?.toString() ?? '')
    )
  );
}
