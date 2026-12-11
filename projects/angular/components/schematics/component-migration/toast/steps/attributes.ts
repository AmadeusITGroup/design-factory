import { TmplAstElement, TmplAstTemplate } from '@angular/compiler';
import {
  findBoundAttribute,
  findBoundEvent,
  findTextAttribute,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';

export interface ToastAttributeFindings {
  hasHeader: boolean;
  hasNonNumericDelay: boolean;
  /** A legacy `aria-live` value that `ariaLive` cannot take over (`polite` and `assertive` are migrated). */
  hasUnmigratedAriaLive: boolean;
  /** The migrated toast hides itself (`autoHide` present). */
  autoHides: boolean;
}

type AutoHideResult = 'kept' | 'removed';

const ARIA_LIVE_VALUES = new Set(['polite', 'assertive']);

function renameInput(element: TmplAstElement, legacyName: string, newName: string, edits: TemplateEdit[]) {
  if (findTextAttribute(element, newName) || findBoundAttribute(element, newName)) {
    return;
  }

  const attribute = findTextAttribute(element, legacyName) ?? findBoundAttribute(element, legacyName);
  if (attribute?.keySpan) {
    edits.push({ start: attribute.keySpan.start.offset, end: attribute.keySpan.end.offset, text: newName });
  }
}

function renameOutput(element: TmplAstElement, legacyName: string, newName: string, edits: TemplateEdit[]) {
  if (findBoundEvent(element, newName)) {
    return;
  }

  const output = findBoundEvent(element, legacyName);
  if (output?.keySpan) {
    edits.push({ start: output.keySpan.start.offset, end: output.keySpan.end.offset, text: newName });
  }
}

/**
 * The legacy `autohide` defaulted to `true` while `autoHide` defaults to `false`:
 * - no `autohide`, `[autohide]="true"`, or a non-empty static value (a truthy string in ng-bootstrap) -> `autoHide`
 * - `[autohide]="false"` or an empty static `autohide` -> removed
 * - any other binding is only renamed to `[autoHide]`
 */
function editAutoHide(element: TmplAstElement, edits: TemplateEdit[], addedAttributes: string[]): AutoHideResult {
  if (findTextAttribute(element, 'autoHide') || findBoundAttribute(element, 'autoHide')) {
    return 'kept';
  }

  const staticAutoHide = findTextAttribute(element, 'autohide');
  if (staticAutoHide) {
    if (staticAutoHide.value.trim() === '') {
      edits.push(removeTextAttribute(staticAutoHide));
      return 'removed';
    }
    edits.push({
      start: staticAutoHide.sourceSpan.start.offset,
      end: staticAutoHide.sourceSpan.end.offset,
      text: 'autoHide'
    });
    return 'kept';
  }

  const boundAutoHide = findBoundAttribute(element, 'autohide');
  if (!boundAutoHide) {
    addedAttributes.push('autoHide');
    return 'kept';
  }

  const value = boundAutoHide.valueSpan?.toString().trim();
  if (value === 'false') {
    edits.push(removeTextAttribute(boundAutoHide));
    return 'removed';
  }
  if (value === 'true') {
    edits.push({
      start: boundAutoHide.sourceSpan.start.offset,
      end: boundAutoHide.sourceSpan.end.offset,
      text: 'autoHide'
    });
  } else if (boundAutoHide.keySpan) {
    edits.push({ start: boundAutoHide.keySpan.start.offset, end: boundAutoHide.keySpan.end.offset, text: 'autoHide' });
  }
  return 'kept';
}

/** The legacy `delay` only matters while the toast hides itself, so it is dropped together with `autohide`. */
function removeDeadDelay(element: TmplAstElement, edits: TemplateEdit[]) {
  const delay = findTextAttribute(element, 'delay') ?? findBoundAttribute(element, 'delay');
  if (delay) {
    edits.push(removeTextAttribute(delay));
  }
}

/** `delay` is a plain number input on `df-toast`, so a static `delay="4000"` must become a property binding. */
function editStaticDelay(element: TmplAstElement, edits: TemplateEdit[]): boolean {
  const delay = findTextAttribute(element, 'delay');
  if (!delay) {
    return false;
  }

  if (!/^\d+$/.test(delay.value.trim())) {
    return true;
  }

  edits.push({
    start: delay.sourceSpan.start.offset,
    end: delay.sourceSpan.end.offset,
    text: `[delay]="${delay.value.trim()}"`
  });
  return false;
}

/** The legacy toast read a static `aria-live` attribute; `df-toast` has an `ariaLive` input instead. */
function editAriaLive(element: TmplAstElement, edits: TemplateEdit[]): boolean {
  if (findTextAttribute(element, 'ariaLive') || findBoundAttribute(element, 'ariaLive')) {
    return false;
  }

  const staticAriaLive = findTextAttribute(element, 'aria-live');
  if (staticAriaLive) {
    if (!ARIA_LIVE_VALUES.has(staticAriaLive.value.trim()) || !staticAriaLive.keySpan) {
      return true;
    }
    edits.push({
      start: staticAriaLive.keySpan.start.offset,
      end: staticAriaLive.keySpan.end.offset,
      text: 'ariaLive'
    });
    return false;
  }

  return !!findBoundAttribute(element, 'aria-live');
}

function hasHeaderTemplate(element: TmplAstElement): boolean {
  return element.children.some(
    (child) =>
      child instanceof TmplAstTemplate &&
      child.tagName === 'ng-template' &&
      child.attributes.some((attribute) => attribute.name === 'ngbToastHeader')
  );
}

function editTemplateReferences(element: TmplAstElement, edits: TemplateEdit[]) {
  for (const reference of element.references) {
    if (reference.value === 'ngbToast') {
      edits.push({
        start: reference.sourceSpan.start.offset,
        end: reference.sourceSpan.end.offset,
        text: `#${reference.name}`
      });
    }
  }
}

export function editToastAttributes(
  element: TmplAstElement,
  edits: TemplateEdit[],
  addedAttributes: string[]
): ToastAttributeFindings {
  const iconDirective = findTextAttribute(element, 'dfInsertToastIcon');
  if (iconDirective) {
    edits.push(removeTextAttribute(iconDirective));
  }

  renameInput(element, 'animation', 'animated', edits);
  const autoHide = editAutoHide(element, edits, addedAttributes);
  let hasNonNumericDelay = false;
  if (autoHide === 'removed') {
    removeDeadDelay(element, edits);
  } else {
    hasNonNumericDelay = editStaticDelay(element, edits);
  }
  const hasUnmigratedAriaLive = editAriaLive(element, edits);
  renameOutput(element, 'hidden', 'closed', edits);
  editTemplateReferences(element, edits);

  return {
    hasHeader:
      !!findTextAttribute(element, 'header') || !!findBoundAttribute(element, 'header') || hasHeaderTemplate(element),
    hasNonNumericDelay,
    hasUnmigratedAriaLive,
    autoHides: autoHide === 'kept'
  };
}
