import { ASTWithSource, BindingType, Chain, TmplAstBoundEvent, TmplAstElement } from '@angular/compiler';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findTextAttribute,
  getStaticClassTokens,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';
import { TAG_IMPORT } from '../constants';
import { editBadgeIcons, insertBadgeInputs } from './badge';
import { getTagInputs, getTagLossyTodoCodes, parseLegacyBadgeClasses } from './static-classes';
import {
  editAriaLabel,
  editDisabledState,
  escapeAttributeValue,
  EVENT_REFERENCE,
  findBinding,
  formatBinding,
  getBoundValue,
  getDisabledInput,
  getHandlerSource,
  getSourceText,
  KEY_EVENT,
  LEGACY_DISABLED_CLASS,
  normalizeExpression,
  removeRoleAndTabindex
} from './tag-shared';
import { BadgeTodoRequest, editBadgeTodos } from './template-todos';

const CLOSE_KEY_EVENT = /^key(?:up|down|press)\.(?:delete|backspace)$/i;
const STOP_PROPAGATION = /^\$event\.stopPropagation\(\)$/;

/** The single direct child close button, guaranteed by the classification. */
function getCloseButton(element: TmplAstElement): TmplAstElement {
  return element.children.find(
    (child): child is TmplAstElement => child instanceof TmplAstElement && child.name === 'button'
  )!;
}

/** Removes the close button with its icon. A button alone on its line leaves a whitespace-only line, removed later. */
function removeCloseButton(button: TmplAstElement, edits: TemplateEdit[]) {
  const content = button.sourceSpan.start.file.content;
  let start = button.sourceSpan.start.offset;
  const lineStart = content.lastIndexOf('\n', start - 1) + 1;
  if (content.slice(lineStart, start).trim() !== '') {
    while (/[ \t]/.test(content[start - 1])) {
      start--;
    }
  }
  edits.push({ start, end: button.sourceSpan.end.offset, text: '' });
}

/**
 * Handler without standalone `$event.stopPropagation()` statements. Other uses, e.g. in a conditional, are kept and
 * reported by the `$event` TODO.
 */
function removeStopPropagation(button: TmplAstElement, output: TmplAstBoundEvent): string {
  const handler = output.handler;
  if (!(handler instanceof ASTWithSource) || handler.source === null) {
    return getHandlerSource(button, output);
  }
  const source = handler.source;
  const statements = (handler.ast instanceof Chain ? handler.ast.expressions : [handler.ast]).map((statement) =>
    source.slice(statement.span.start, statement.span.end).trim()
  );
  const kept = statements.filter((statement) => !STOP_PROPAGATION.test(statement));
  return kept.length === statements.length ? source : kept.join('; ');
}

/** Close handler without `$event.stopPropagation()` (`df-tag` does not bubble the close click). */
function getCloseHandler(button: TmplAstElement): { expression: string | null; todo: BadgeTodoRequest | null } {
  const output = button.outputs[0];
  const source = getSourceText(button, output.sourceSpan);
  const expression = normalizeExpression(removeStopPropagation(button, output)) || null;
  if (expression === null) {
    return {
      expression,
      todo: {
        code: 'badge.close-handler',
        detail: `The close handler ${source} only stopped propagation and was removed.`
      }
    };
  }
  return {
    expression,
    todo: EVENT_REFERENCE.test(expression)
      ? { code: 'badge.close-handler', detail: `The close handler ${source} uses $event.` }
      : null
  };
}

/**
 * Removes key handlers, as `df-tag` emits `(closeRequested)` on Delete/Backspace. A Delete/Backspace handler that
 * repeats the close handler is dropped; other handlers are reported in a TODO.
 */
function editKeyHandlers(
  element: TmplAstElement,
  closeExpression: string | null,
  edits: TemplateEdit[]
): BadgeTodoRequest | null {
  const removed: string[] = [];
  for (const output of element.outputs.filter((candidate) => KEY_EVENT.test(candidate.name))) {
    const handler = getHandlerSource(element, output);
    edits.push(removeTextAttribute(output));
    const repeatsClose =
      CLOSE_KEY_EVENT.test(output.name) &&
      !EVENT_REFERENCE.test(handler) &&
      normalizeExpression(handler) === closeExpression;
    if (!repeatsClose) {
      removed.push(getSourceText(element, output.sourceSpan));
    }
  }

  return removed.length > 0
    ? { code: 'badge.key-handler', detail: `Removed key handlers: ${removed.join(' ')}.` }
    : null;
}

/** Container disabled state first, otherwise the close button one. */
function editTagDisabledState(element: TmplAstElement, button: TmplAstElement, edits: TemplateEdit[]): string | null {
  const disabled = editDisabledState(element, edits);
  if (disabled || findBinding(element, BindingType.Property, 'disabled')) {
    return disabled;
  }
  return getDisabledInput(button, true);
}

function getCloseButtonLabel(button: TmplAstElement): string | null {
  const label = findTextAttribute(button, 'aria-label');
  if (label?.value) {
    return `aria-label="${escapeAttributeValue(label.value)}"`;
  }
  const bound = findBinding(button, BindingType.Attribute, 'aria-label');
  return bound ? formatBinding('[aria-label]', getBoundValue(button, bound)) : null;
}

function getAriaLabelTodo(source: ReturnType<typeof editAriaLabel>['source']): BadgeTodoRequest | null {
  switch (source) {
    case 'fallback':
      return { code: 'badge.aria-label-review', detail: 'aria-label was reused from the close button label.' };
    case 'generated':
      return { code: 'badge.aria-label-review', detail: 'aria-label was generated from the badge text.' };
    case 'missing':
      return { code: 'badge.missing-aria-label' };
    default:
      return null;
  }
}

/** Rewrites a closable legacy badge (`.df-closable` + close button) to `df-tag`. */
export function editTagCandidate(element: TmplAstElement, edits: TemplateEdit[]): StandaloneImportRequirement {
  const tokens = getStaticClassTokens(element);
  const classes = parseLegacyBadgeClasses(tokens);
  const removedTokens = new Set([...classes.legacyTokens, LEGACY_DISABLED_CLASS]);
  const customStyles = tokens.some((token) => !removedTokens.has(token));
  const button = getCloseButton(element);
  const colorMixIcon = editBadgeIcons(element, edits, button);
  const closeHandler = getCloseHandler(button);

  removeRoleAndTabindex(element, edits);
  const disabled = editTagDisabledState(element, button, edits);
  const keyHandlerTodo = editKeyHandlers(element, closeHandler.expression, edits);
  const ariaLabel = editAriaLabel(element, edits, getCloseButtonLabel(button), button);
  const ariaLabelTodo = getAriaLabelTodo(ariaLabel.source);
  removeCloseButton(button, edits);

  editBadgeTodos(
    element,
    [
      'badge.tag-review',
      ...getTagLossyTodoCodes(classes),
      ...(customStyles ? (['badge.custom-styles'] as const) : []),
      ...(colorMixIcon ? (['badge.icon-color'] as const) : []),
      ...(keyHandlerTodo ? [keyHandlerTodo] : []),
      ...(closeHandler.todo ? [closeHandler.todo] : []),
      ...(ariaLabelTodo ? [ariaLabelTodo] : [])
    ],
    edits,
    'tag'
  );
  editStaticClassTokens(element, removedTokens, edits);
  editStartTagName(element, 'df-tag', edits);
  editEndTagName(element, 'df-tag', edits);
  insertBadgeInputs(
    element,
    [
      ...getTagInputs(classes),
      ...(disabled ? [disabled] : []),
      ...(ariaLabel.input ? [ariaLabel.input] : []),
      ...(closeHandler.expression ? [formatBinding('(closeRequested)', closeHandler.expression)] : [])
    ],
    edits
  );
  return TAG_IMPORT;
}
