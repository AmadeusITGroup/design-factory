import {
  ASTWithSource,
  BindingType,
  TmplAstBoundEvent,
  TmplAstElement,
  TmplAstIfBlock,
  TmplAstNode
} from '@angular/compiler';
import { getSignificantChildren } from '../../shared/control-flow';
import { findBoundAttribute, findBoundEvent, findTextAttribute, TemplateEdit } from '../../shared/template-edits';

export interface ToastCloseButtonFindings {
  migrated: boolean;
  /** Close button click handler that differs from the existing `(hidden)` handler. */
  conflictingHandler?: string;
  /** The click handler of the removed button became the `(closed)` handler, which also runs on auto-hide. */
  handlerMoved?: boolean;
  /** Classes of the removed button that are neither legacy button styling nor utilities. */
  customClasses?: string[];
}

interface CloseButtonCandidate {
  button: TmplAstElement;
  /** The node to remove: the button itself, or an `@if` block wrapping only the button. */
  node: TmplAstNode;
  condition?: string;
}

const CLOSE_ICON_CLASSES = new Set(['fa-xmark', 'btn-close']);
const DEFAULT_CLOSE_LABEL = 'Close';
/** Legacy button styling, icon classes and spacing utilities that disappear with the removed button. */
const LEGACY_CLOSE_BUTTON_CLASS =
  /^(?:btn|btn-.+|df-btn-.+|fa[a-z]?|fa-.+|[mp][xytbselr]?-(?:auto|\d+)|float-.+|align-.+)$/;

function getSource(node: {
  sourceSpan: { start: { offset: number; file: { content: string } }; end: { offset: number } };
}) {
  return node.sourceSpan.start.file.content.slice(node.sourceSpan.start.offset, node.sourceSpan.end.offset);
}

function isCloseButton(node: TmplAstNode): node is TmplAstElement {
  if (!(node instanceof TmplAstElement) || node.name !== 'button' || getSignificantChildren(node.children).length > 0) {
    return false;
  }

  const classes = findTextAttribute(node, 'class')?.value.split(/\s+/) ?? [];
  const clickOutputs = node.outputs.filter((output) => output.name === 'click');
  return (
    classes.some((className) => CLOSE_ICON_CLASSES.has(className)) &&
    clickOutputs.length === 1 &&
    node.outputs.length === 1 &&
    node.references.length === 0
  );
}

function findCloseButton(element: TmplAstElement): CloseButtonCandidate | null {
  const candidates: CloseButtonCandidate[] = [];
  for (const child of getSignificantChildren(element.children)) {
    if (isCloseButton(child)) {
      candidates.push({ button: child, node: child });
    } else if (child instanceof TmplAstIfBlock && child.branches.length === 1) {
      const branch = child.branches[0];
      const branchChildren = getSignificantChildren(branch.children);
      if (
        branchChildren.length === 1 &&
        isCloseButton(branchChildren[0]) &&
        branch.expression &&
        !branch.expressionAlias
      ) {
        candidates.push({
          button: branchChildren[0],
          node: child,
          condition: (branch.expression as ASTWithSource).source?.trim() ?? undefined
        });
      }
    }
  }

  return candidates.length === 1 ? candidates[0] : null;
}

function getHandlerSource(output: TmplAstBoundEvent): string {
  return output.handlerSpan.start.file.content.slice(output.handlerSpan.start.offset, output.handlerSpan.end.offset);
}

function normalize(source: string): string {
  return source.replace(/\s+/g, '').replace(/;$/, '');
}

function getCloseLabelAttributes(button: TmplAstElement): string[] {
  const boundLabel = button.inputs.find((input) => input.type === BindingType.Attribute && input.name === 'aria-label');
  if (boundLabel?.valueSpan) {
    return [`[ariaCloseButtonLabel]="${boundLabel.valueSpan.toString()}"`];
  }

  const label = findTextAttribute(button, 'aria-label');
  if (!label) {
    return [];
  }

  const i18n = /\si18n-aria-label="([^"]*)"/.exec(getSource(button));
  if (!i18n && label.value === DEFAULT_CLOSE_LABEL) {
    return [];
  }

  return [
    `ariaCloseButtonLabel="${label.value}"`,
    ...(i18n ? [i18n[1] ? `i18n-ariaCloseButtonLabel="${i18n[1]}"` : 'i18n-ariaCloseButtonLabel'] : [])
  ];
}

/**
 * Replaces a hand-written close button projected into the legacy toast with the `closable` input of `df-toast`.
 * The click handler moves to `(closed)`, which `df-toast` emits once its closing transition is done.
 */
export function editToastCloseButton(
  element: TmplAstElement,
  edits: TemplateEdit[],
  addedAttributes: string[]
): ToastCloseButtonFindings {
  if (findTextAttribute(element, 'closable') || findBoundAttribute(element, 'closable')) {
    return { migrated: false };
  }

  const candidate = findCloseButton(element);
  if (!candidate) {
    return { migrated: false };
  }

  const clickHandler = getHandlerSource(candidate.button.outputs[0]);
  const closedOutput = findBoundEvent(element, 'hidden') ?? findBoundEvent(element, 'closed');
  const findings: ToastCloseButtonFindings = { migrated: true };
  const customClasses = (findTextAttribute(candidate.button, 'class')?.value.split(/\s+/) ?? []).filter(
    (className) => className && !LEGACY_CLOSE_BUTTON_CLASS.test(className)
  );
  if (customClasses.length > 0) {
    findings.customClasses = customClasses;
  }

  edits.push({ start: candidate.node.sourceSpan.start.offset, end: candidate.node.sourceSpan.end.offset, text: '' });
  addedAttributes.push(candidate.condition ? `[closable]="${candidate.condition}"` : 'closable');
  addedAttributes.push(...getCloseLabelAttributes(candidate.button));

  if (!closedOutput) {
    addedAttributes.push(`(closed)="${clickHandler}"`);
    findings.handlerMoved = true;
  } else if (normalize(getHandlerSource(closedOutput)) !== normalize(clickHandler)) {
    findings.conflictingHandler = clickHandler;
  }

  return findings;
}
