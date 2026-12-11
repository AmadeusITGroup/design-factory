import { TmplAstElement } from '@angular/compiler';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findBoundEvent,
  findTextAttribute,
  getStaticClassTokens,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';
import { TAG_BUTTON_IMPORT } from '../constants';
import { editBadgeIcons, insertBadgeInputs } from './badge';
import { getTagInputs, getTagLossyTodoCodes, parseLegacyBadgeClasses } from './static-classes';
import {
  editAriaLabel,
  editDisabledState,
  EVENT_REFERENCE,
  formatBinding,
  getHandlerSource,
  getSourceText,
  KEY_EVENT,
  LEGACY_DISABLED_CLASS,
  normalizeExpression,
  removeRoleAndTabindex
} from './tag-shared';
import { BadgeTodoRequest, editBadgeTodos } from './template-todos';

const ACTIVATION_KEY_EVENT = /^key(?:up|down|press)\.(?:enter|space)$/i;
const NATIVE_BUTTON_WITHOUT_TYPE_DETAIL =
  'The legacy native button had no type, so it submitted its parent form; df-tag-button never submits a form.';

/**
 * Removes key handlers, as `df-tag-button` turns Enter/Space into `(click)`. An Enter/Space handler becomes the
 * `(click)` handler when there is none; it is dropped when it repeats it. Other handlers are reported in a TODO.
 */
function editKeyHandlers(element: TmplAstElement, edits: TemplateEdit[]): BadgeTodoRequest | null {
  const click = findBoundEvent(element, 'click');
  let clickExpression = click ? normalizeExpression(getHandlerSource(element, click)) : null;
  const removed: string[] = [];

  for (const output of element.outputs.filter((candidate) => KEY_EVENT.test(candidate.name))) {
    const handler = getHandlerSource(element, output);
    const expression = normalizeExpression(handler);
    const activation = ACTIVATION_KEY_EVENT.test(output.name) && !EVENT_REFERENCE.test(handler);

    if (activation && clickExpression === null) {
      clickExpression = expression;
      edits.push({
        start: output.sourceSpan.start.offset,
        end: output.sourceSpan.end.offset,
        text: formatBinding('(click)', handler)
      });
      continue;
    }

    edits.push(removeTextAttribute(output));
    if (!activation || expression !== clickExpression) {
      removed.push(getSourceText(element, output.sourceSpan));
    }
  }

  return removed.length > 0
    ? { code: 'badge.key-handler', detail: `Removed key handlers: ${removed.join(' ')}.` }
    : null;
}

/** Rewrites an interactive legacy badge (`role="button"` or native `<button>`) to `df-tag-button`. */
export function editTagButtonCandidate(element: TmplAstElement, edits: TemplateEdit[]): StandaloneImportRequirement {
  const tokens = getStaticClassTokens(element);
  const classes = parseLegacyBadgeClasses(tokens);
  const removedTokens = new Set([...classes.legacyTokens, LEGACY_DISABLED_CLASS]);
  const customStyles = tokens.some((token) => !removedTokens.has(token));
  const colorMixIcon = editBadgeIcons(element, edits);
  const nativeButtonType = element.name === 'button' ? findTextAttribute(element, 'type') : undefined;

  if (nativeButtonType) {
    edits.push(removeTextAttribute(nativeButtonType));
  }
  removeRoleAndTabindex(element, edits);
  const disabled = editDisabledState(element, edits);
  const keyHandlerTodo = editKeyHandlers(element, edits);
  const ariaLabel = editAriaLabel(element, edits);

  editBadgeTodos(
    element,
    [
      element.name === 'button' && !nativeButtonType
        ? { code: 'badge.tag-review', detail: NATIVE_BUTTON_WITHOUT_TYPE_DETAIL }
        : 'badge.tag-review',
      ...getTagLossyTodoCodes(classes),
      ...(customStyles ? (['badge.custom-styles'] as const) : []),
      ...(colorMixIcon ? (['badge.icon-color'] as const) : []),
      ...(keyHandlerTodo ? [keyHandlerTodo] : []),
      ...(ariaLabel.source === 'generated' ? (['badge.aria-label-review'] as const) : []),
      ...(ariaLabel.source === 'missing' ? (['badge.missing-aria-label'] as const) : [])
    ],
    edits,
    'tag-button'
  );
  editStaticClassTokens(element, removedTokens, edits);
  editStartTagName(element, 'df-tag-button', edits);
  editEndTagName(element, 'df-tag-button', edits);
  insertBadgeInputs(
    element,
    [...getTagInputs(classes), ...(disabled ? [disabled] : []), ...(ariaLabel.input ? [ariaLabel.input] : [])],
    edits
  );
  return TAG_BUTTON_IMPORT;
}
