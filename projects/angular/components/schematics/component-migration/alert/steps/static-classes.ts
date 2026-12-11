import { TmplAstElement } from '@angular/compiler';
import {
  findBoundAttribute,
  findTextAttribute,
  getStartTagInsertOffset,
  hasDynamicClassBinding,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';

const SIZE_CLASSES = new Map([
  ['df-alert-sm', 'sm'],
  ['df-alert-lg', 'lg']
]);
const BANNER_CLASSES = new Set(['df-page-alert', 'df-card-alert']);
const RESPONSIVE_BREAKPOINT = '(?:sm|md|lg|xl|xxl)';
const SPACING_CLASS = new RegExp(`^[mp][trblxy]?(?:-${RESPONSIVE_BREAKPOINT})?-(?:n?\\d+|auto)$`);
const BOTTOM_MARGIN_CLASS = new RegExp(`^m(?:[by])?(?:-${RESPONSIVE_BREAKPOINT})?-(?:n?\\d+|auto)$`);
const UTILITY_CLASS_PATTERNS = [
  SPACING_CLASS,
  /^d(?:-(?:sm|md|lg|xl|xxl))?-(?:none|inline|inline-block|block|grid|inline-grid|table|table-row|table-cell|flex|inline-flex)$/,
  /^w-(?:25|50|75|100|auto)$/,
  /^h-(?:25|50|75|100|auto)$/,
  /^text-/,
  /^fw-/,
  /^fs-/,
  /^lh-/,
  /^align-/,
  /^justify-content-/,
  /^align-items-/,
  /^align-self-/,
  /^flex-/,
  /^overflow-/,
  /^position-/,
  /^rounded(?:-.+)?$/,
  /^border(?:-.+)?$/,
  /^word-break-all$/,
  /^overflow-wrap-word$/
];

function hasBottomMarginClass(classes: string[]): boolean {
  return classes.some((className) => BOTTOM_MARGIN_CLASS.test(className));
}

function isUtilityClass(className: string): boolean {
  return UTILITY_CLASS_PATTERNS.some((pattern) => pattern.test(className));
}

function shouldAddDefaultBottomMargin(element: TmplAstElement, classes: string[], remainingClasses: string[]): boolean {
  if (hasDynamicClassBinding(element) || hasBottomMarginClass(classes)) {
    return false;
  }

  if (classes.some((className) => BANNER_CLASSES.has(className))) {
    return false;
  }

  if (findTextAttribute(element, 'appearance') || findBoundAttribute(element, 'appearance')) {
    return false;
  }

  return remainingClasses.every(isUtilityClass);
}

export function editStaticClasses(element: TmplAstElement, edits: TemplateEdit[]) {
  const classAttribute = findTextAttribute(element, 'class');
  const classes = classAttribute?.value.split(/\s+/).filter(Boolean) ?? [];
  const removableClasses = new Set<string>();
  const addedAttributes: string[] = [];

  const sizeClasses = classes.filter((className) => SIZE_CLASSES.has(className));
  if (sizeClasses.length === 1 && !findTextAttribute(element, 'size') && !findBoundAttribute(element, 'size')) {
    removableClasses.add(sizeClasses[0]);
    addedAttributes.push(`size="${SIZE_CLASSES.get(sizeClasses[0])}"`);
  }

  const hasBannerClass = classes.some((className) => BANNER_CLASSES.has(className));
  if (hasBannerClass && !findTextAttribute(element, 'appearance') && !findBoundAttribute(element, 'appearance')) {
    for (const className of BANNER_CLASSES) {
      removableClasses.add(className);
    }
    addedAttributes.push('appearance="banner"');
  }

  const remainingClasses = classes.filter((className) => !removableClasses.has(className));
  if (shouldAddDefaultBottomMargin(element, classes, remainingClasses)) {
    remainingClasses.push('mb-5');
  }

  if (removableClasses.size === 0 && remainingClasses.length === classes.length && addedAttributes.length === 0) {
    return;
  }

  if (!classAttribute && remainingClasses.length > 0) {
    addedAttributes.unshift(`class="${remainingClasses.join(' ')}"`);
  } else if (classAttribute && remainingClasses.length === 0) {
    edits.push(removeTextAttribute(classAttribute));
  } else if (classAttribute?.valueSpan) {
    edits.push({
      start: classAttribute.valueSpan.start.offset,
      end: classAttribute.valueSpan.end.offset,
      text: remainingClasses.join(' ')
    });
  }

  if (addedAttributes.length > 0) {
    const insertOffset = getStartTagInsertOffset(element);
    edits.push({
      start: insertOffset,
      end: insertOffset,
      text: ` ${addedAttributes.join(' ')}`
    });
  }
}
