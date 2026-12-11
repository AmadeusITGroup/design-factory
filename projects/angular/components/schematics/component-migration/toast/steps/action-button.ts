import { TmplAstElement } from '@angular/compiler';
import {
  findTextAttribute,
  getDescendantElements,
  getStaticClassTokens,
  TemplateEdit
} from '../../shared/template-edits';

export interface ToastActionFindings {
  /** A projected `df-toast-action` element that could not be converted to `dfToastAction`. */
  unconverted: boolean;
  /** The toast has a legacy `df-toast-action` element, whether or not it was converted. */
  present: boolean;
}

const LEGACY_ACTION_CLASS = 'df-toast-action';
/** Button styling classes replaced by the `dfToastAction` look. */
const LEGACY_BUTTON_CLASS = /^(?:btn|btn-.+|df-btn-.+|df-toast-action)$/;
const ICON_ONLY_CLASS = /icononly|^fa[a-z]?$|^fa-/;

function canConvertAction(button: TmplAstElement, tokens: string[]): boolean {
  return (
    button.name === 'button' &&
    !!findTextAttribute(button, 'class')?.valueSpan &&
    !button.inputs.some((input) => input.name === 'class' || input.name === 'ngClass') &&
    !tokens.some((token) => ICON_ONLY_CLASS.test(token))
  );
}

/**
 * Converts `<button class="btn ... df-toast-action">` to `<button dfToastAction>`: the directive supplies the
 * button styling, so the legacy button classes are dropped and any other class is kept. Anything that is not a plain
 * text-button (an anchor, a dynamic class, an icon-only button) is left for the `toast.action` TODO.
 */
export function editToastActionButtons(element: TmplAstElement, edits: TemplateEdit[]): ToastActionFindings {
  const findings: ToastActionFindings = { unconverted: false, present: false };

  for (const descendant of getDescendantElements(element)) {
    const tokens = getStaticClassTokens(descendant);
    if (!tokens.includes(LEGACY_ACTION_CLASS) || findTextAttribute(descendant, 'dfToastAction')) {
      continue;
    }

    findings.present = true;
    if (!canConvertAction(descendant, tokens)) {
      findings.unconverted = true;
      continue;
    }

    const classAttribute = findTextAttribute(descendant, 'class')!;
    const remaining = tokens.filter((token) => !LEGACY_BUTTON_CLASS.test(token));
    edits.push({
      start: classAttribute.sourceSpan.start.offset,
      end: classAttribute.sourceSpan.end.offset,
      text: remaining.length > 0 ? `dfToastAction class="${remaining.join(' ')}"` : 'dfToastAction'
    });
  }

  return findings;
}
