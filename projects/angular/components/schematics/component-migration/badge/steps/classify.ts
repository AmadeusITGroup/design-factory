import { BindingType, TmplAstElement } from '@angular/compiler';
import {
  LEGACY_BADGE_CLASS,
  LEGACY_CLOSABLE_CLASS,
  LEGACY_DOT_CLASS,
  LEGACY_OUTLINE_CLASS_PREFIX,
  LEGACY_SOFT_CLASS_SUFFIX,
  MIGRATED_BADGE_ELEMENTS,
  BadgeTodoCode
} from '../constants';
import { isSupportedLegacyColor, parseColorClass } from './static-classes';
import {
  findBoundEvent,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getDescendantElements,
  getStaticOrInterpolatedClassTokens,
  TemplateElementMatch
} from '../../shared/template-edits';

export type BadgeTarget = 'badge' | 'tag' | 'tag-button';

export type BadgeSkipCode = Extract<
  BadgeTodoCode,
  | 'badge.dynamic-classes'
  | 'badge.unsupported-color'
  | 'badge.native-interactive-host'
  | 'badge.interactive-closable'
  | 'badge.interactive-review'
  | 'badge.unsupported-close'
  | 'badge.interactive-without-role'
  | 'badge.dot-tag'
>;

export type BadgeCandidate = TemplateElementMatch &
  (
    | { target: BadgeTarget; skip?: undefined; skipDetail?: undefined }
    | { target?: undefined; skip: BadgeSkipCode; skipDetail?: string }
  );

interface Classification {
  result: BadgeTarget | BadgeSkipCode;
  detail?: string;
}

const FORM_BUTTON_ATTRIBUTES = ['form', 'formaction', 'formmethod', 'formtarget'];
const LEGACY_BUTTON_CLASS = 'btn';
const DF_BUTTON_ATTRIBUTES = ['dfButton', 'dfIconButton'];
const INTERACTION_EVENT = /^(?:click|keyup|keydown|keypress)(?:\.|$)/;
const COLOR_CLASS = /^bg-/;
const LEGACY_CLASS_BINDING = /^(?:bg-|df-badge|df-closable$|rounded-pill$|badge$)/;

export function isLegacyBadge(element: TmplAstElement): boolean {
  return (
    !MIGRATED_BADGE_ELEMENTS.has(element.name) &&
    getStaticOrInterpolatedClassTokens(element).includes(LEGACY_BADGE_CLASS)
  );
}

/** `[class]`, `[ngClass]`, static `ngClass`, interpolated `class`, or `[class.x]` where `x` is a legacy badge class. */
function hasDynamicLegacyClasses(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'ngClass') ||
    element.inputs.some(
      (input) =>
        input.name === 'class' ||
        input.name === 'ngClass' ||
        (input.type === BindingType.Class && LEGACY_CLASS_BINDING.test(input.name))
    )
  );
}

function hasUnsupportedColor(tokens: string[]): boolean {
  return tokens.some((token) => {
    if (token.startsWith(LEGACY_OUTLINE_CLASS_PREFIX)) {
      return !isSupportedLegacyColor(token.slice(LEGACY_OUTLINE_CLASS_PREFIX.length));
    }
    if (COLOR_CLASS.test(token)) {
      const color = token.slice(3);
      return !isSupportedLegacyColor(
        color.endsWith(LEGACY_SOFT_CLASS_SUFFIX) ? color.slice(0, -LEGACY_SOFT_CLASS_SUFFIX.length) : color
      );
    }
    return false;
  });
}

function hasInteractionOutput(element: TmplAstElement): boolean {
  return element.outputs.some((output) => INTERACTION_EVENT.test(output.name));
}

function hasRole(element: TmplAstElement, role: string): boolean {
  return findTextAttribute(element, 'role')?.value === role;
}

/** Close button candidates, `span[role="button"]` aside. */
function getButtonDescendants(element: TmplAstElement): TmplAstElement[] {
  return getDescendantElements(element).filter((descendant) => descendant.name === 'button');
}

function hasRoleButtonDescendant(element: TmplAstElement): boolean {
  return getDescendantElements(element).some(
    (descendant) => descendant.name === 'span' && hasRole(descendant, 'button')
  );
}

/** Whether the button has a single `(click)` handler, as the built-in `df-tag` close button requires. */
function isCloseButton(button: TmplAstElement): boolean {
  return button.outputs.length === 1 && button.outputs[0].name === 'click';
}

/** A native button that may submit or reset a form keeps its native semantics. */
function isFormButton(element: TmplAstElement): boolean {
  const type = findTextAttribute(element, 'type');
  return (
    (!!type && type.value.trim().toLowerCase() !== 'button') ||
    element.inputs.some((input) => input.name === 'type') ||
    FORM_BUTTON_ATTRIBUTES.some((name) => findTextAttribute(element, name))
  );
}

/** A host also handled by `migrate-button` (legacy `.btn` or DF button directive) keeps its button semantics. */
function isButtonHost(element: TmplAstElement, tokens: string[]): boolean {
  return (
    tokens.includes(LEGACY_BUTTON_CLASS) ||
    element.attributes.some((attribute) => DF_BUTTON_ATTRIBUTES.includes(attribute.name))
  );
}

/** Why a closable-looking badge cannot become `df-tag`, or `null` when it can. */
function getUnsupportedCloseReason(element: TmplAstElement, tokens: string[]): Classification | null {
  const buttons = getButtonDescendants(element);
  const unsupported = (detail: string): Classification => ({ result: 'badge.unsupported-close', detail });
  if (!tokens.includes(LEGACY_CLOSABLE_CLASS)) {
    return unsupported('The badge contains a button but has no df-closable class.');
  }
  if (buttons.length === 0) {
    return unsupported('The badge has the df-closable class but no close button.');
  }
  if (buttons.length > 1) {
    return unsupported('The badge contains several buttons.');
  }
  if (!element.children.includes(buttons[0])) {
    return unsupported('The close button is inside control flow or a nested element, so it cannot always be rendered.');
  }
  if (findTextAttribute(buttons[0], 'hidden') || buttons[0].inputs.some((input) => input.name === 'hidden')) {
    return unsupported('The close button can be hidden, so it cannot always be rendered.');
  }
  if (isFormButton(buttons[0])) {
    return unsupported('The close button may submit or reset a form.');
  }
  if (!isCloseButton(buttons[0])) {
    return unsupported(
      'The close button does not have a single (click) handler, so it cannot be migrated automatically. This does not mean the badge has another action.'
    );
  }
  if (
    getDescendantElements(buttons[0]).some(
      (descendant) => isLegacyBadge(descendant) || MIGRATED_BADGE_ELEMENTS.has(descendant.name)
    )
  ) {
    return unsupported('The close button contains another badge.');
  }
  if (hasRole(element, 'button') || findBoundEvent(element, 'click')) {
    return {
      result: 'badge.interactive-closable',
      detail: 'The closable badge also has role="button" or a (click) handler on its host.'
    };
  }
  return null;
}

/** A `span[role="button"]` with its own interaction output is a primary action distinct from a close control. */
function hasPrimaryActionDescendant(element: TmplAstElement): boolean {
  return getDescendantElements(element).some(
    (descendant) => descendant.name === 'span' && hasRole(descendant, 'button') && hasInteractionOutput(descendant)
  );
}

function classifyInteraction(element: TmplAstElement, tokens: string[]): Classification {
  const nativeButton = element.name === 'button';

  if (hasRole(element, 'group') || hasRoleButtonDescendant(element)) {
    return hasPrimaryActionDescendant(element) && getButtonDescendants(element).length > 0
      ? {
          result: 'badge.interactive-closable',
          detail: 'The badge has a span[role="button"] primary action and a separate close button.'
        }
      : {
          result: 'badge.interactive-review',
          detail:
            'The badge has role="group" or a span[role="button"] but no confirmed primary action next to a close button.'
        };
  }
  if (tokens.includes(LEGACY_CLOSABLE_CLASS) || getButtonDescendants(element).length > 0) {
    const unsupported =
      getUnsupportedCloseReason(element, tokens) ??
      (nativeButton
        ? ({
            result: 'badge.unsupported-close',
            detail: 'A native button cannot contain a close button.'
          } satisfies Classification)
        : null);
    return unsupported ?? { result: 'tag' };
  }
  if (nativeButton || hasRole(element, 'button')) {
    return { result: 'tag-button' };
  }
  if (hasInteractionOutput(element)) {
    return { result: 'badge.interactive-without-role' };
  }
  return { result: 'badge' };
}

function classify(element: TmplAstElement): Classification {
  const tokens = getStaticOrInterpolatedClassTokens(element);

  if (hasDynamicLegacyClasses(element)) {
    return { result: 'badge.dynamic-classes' };
  }
  if (isButtonHost(element, tokens)) {
    return {
      result: 'badge.native-interactive-host',
      detail: 'The badge is also a button (btn class or dfButton/dfIconButton), handled by migrate-button.'
    };
  }
  if (element.name === 'a') {
    return { result: 'badge.native-interactive-host', detail: 'The badge is a native link.' };
  }
  if (element.name === 'button' && isFormButton(element)) {
    return {
      result: 'badge.native-interactive-host',
      detail: 'The badge is a native button that may submit or reset a form.'
    };
  }
  if (hasUnsupportedColor(tokens)) {
    return { result: 'badge.unsupported-color' };
  }
  if (tokens.filter((token) => parseColorClass(token)).length > 1) {
    return {
      result: 'badge.unsupported-color',
      detail: 'The badge has several color classes, so its type and appearance are ambiguous.'
    };
  }

  const classification = classifyInteraction(element, tokens);
  const isTag = classification.result !== 'badge' && classification.result !== 'badge.interactive-without-role';
  return tokens.includes(LEGACY_DOT_CLASS) && isTag ? { result: 'badge.dot-tag' } : classification;
}

/** Finds every legacy badge and classifies it as a migration target or a skip TODO. */
export function getBadgeCandidates(template: string): BadgeCandidate[] {
  return findTemplateElementsWithAncestors(template, isLegacyBadge).map((match) => {
    const { result, detail } = classify(match.element);
    return result.startsWith('badge.')
      ? { ...match, skip: result as BadgeSkipCode, ...(detail ? { skipDetail: detail } : {}) }
      : { ...match, target: result as BadgeTarget };
  });
}
