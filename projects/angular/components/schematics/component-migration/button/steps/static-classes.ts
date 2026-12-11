import { TmplAstElement, TmplAstText } from '@angular/compiler';
import {
  findTextAttribute,
  getStartTagAttributesOffset,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';
import {
  BUTTON_VISUAL_DIRECTIVE_IMPORTS,
  ButtonVisualDirective,
  getButtonVisualAttributes,
  getRemovableButtonVisualClasses,
  getStaticButtonVisual,
  hasIconOnlyButtonClasses
} from '../../shared/button-visual-classes';
import { ButtonCandidate } from '../types';

const PROJECTED_ICON_ELEMENT_NAMES = new Set(['span', 'i', 'df-icon']);

export { hasIconOnlyButtonClasses };

export function hasSupportedStaticButtonClasses(classes: string[]): boolean {
  return getStaticButtonVisual(classes) !== null;
}

function isWhitespaceTextNode(node: unknown): boolean {
  return node instanceof TmplAstText && node.value.trim() === '';
}

function hasStaticClasses(element: TmplAstElement): boolean {
  const classes = element.attributes
    .find((attribute) => attribute.name === 'class')
    ?.value.split(/\s+/)
    .filter(Boolean);
  return !!classes?.length;
}

function isSimpleProjectedIconElement(element: TmplAstElement): boolean {
  return (
    PROJECTED_ICON_ELEMENT_NAMES.has(element.name) &&
    element.attributes.every((attribute) => attribute.name === 'class' || attribute.name === 'aria-hidden') &&
    element.inputs.length === 0 &&
    element.outputs.length === 0 &&
    element.references.length === 0 &&
    element.children.every(isWhitespaceTextNode) &&
    hasStaticClasses(element)
  );
}

function getProjectedIconElement(element: TmplAstElement): TmplAstElement | null {
  const contentChildren = element.children.filter((child) => !isWhitespaceTextNode(child));

  if (contentChildren.length === 0) {
    return null;
  }

  if (
    contentChildren.length === 1 &&
    contentChildren[0] instanceof TmplAstElement &&
    isSimpleProjectedIconElement(contentChildren[0])
  ) {
    return contentChildren[0];
  }

  return null;
}

export function hasProjectedIconOnlyContent(element: TmplAstElement): boolean {
  return element.children.some((child) => !isWhitespaceTextNode(child));
}

export function hasSafeProjectedIconOnlyContent(element: TmplAstElement): boolean {
  return getProjectedIconElement(element) !== null;
}

export function hasIconOnlyAccessibleName(element: TmplAstElement): boolean {
  return (
    element.attributes.some(
      (attribute) =>
        (attribute.name === 'aria-label' ||
          attribute.name === 'aria-labelledby' ||
          attribute.name === 'prefixAriaLabelledby') &&
        attribute.value.trim() !== ''
    ) ||
    element.inputs.some(
      (input) =>
        input.name === 'aria-label' || input.name === 'aria-labelledby' || input.name === 'prefixAriaLabelledby'
    )
  );
}

function getButtonDirective(candidate: ButtonCandidate): ButtonVisualDirective {
  const iconOnly = hasIconOnlyButtonClasses(candidate.classes);

  return iconOnly ? 'dfIconButton' : 'dfButton';
}

function getProjectedIconClasses(element: TmplAstElement): string[] {
  const iconElement = getProjectedIconElement(element);
  return iconElement ? iconElement.attributes.find((attribute) => attribute.name === 'class')!.value.split(/\s+/) : [];
}

function editStaticClass(candidate: ButtonCandidate, edits: TemplateEdit[]) {
  const visual = getStaticButtonVisual(candidate.classes)!;
  const removableClasses = getRemovableButtonVisualClasses(visual);
  const remainingClasses = [...candidate.classes.filter((className) => !removableClasses.has(className))];

  for (const className of getProjectedIconClasses(candidate.element)) {
    if (className && !remainingClasses.includes(className)) {
      remainingClasses.push(className);
    }
  }

  if (remainingClasses.length === 0) {
    edits.push(removeTextAttribute(candidate.staticClassAttribute));
    return;
  }

  if (candidate.staticClassAttribute.valueSpan) {
    edits.push({
      start: candidate.staticClassAttribute.valueSpan.start.offset,
      end: candidate.staticClassAttribute.valueSpan.end.offset,
      text: remainingClasses.join(' ')
    });
  }
}

function editProjectedIconContent(candidate: ButtonCandidate, edits: TemplateEdit[]) {
  if (!hasIconOnlyButtonClasses(candidate.classes) || !hasSafeProjectedIconOnlyContent(candidate.element)) {
    return;
  }

  edits.push({
    start: candidate.element.startSourceSpan.end.offset,
    end: candidate.element.endSourceSpan?.start.offset ?? candidate.element.startSourceSpan.end.offset,
    text: ''
  });
}

function editApi(candidate: ButtonCandidate, buttonAttributes: string, edits: TemplateEdit[]) {
  const insertOffset = getStartTagAttributesOffset(candidate.element);
  edits.push({
    start: insertOffset,
    end: insertOffset,
    text: ` ${buttonAttributes}`
  });
}

function editStaticButtonType(candidate: ButtonCandidate, edits: TemplateEdit[]) {
  if (candidate.element.name !== 'button') {
    return;
  }

  const typeAttribute = findTextAttribute(candidate.element, 'type');
  if (typeAttribute?.value === 'button') {
    edits.push(removeTextAttribute(typeAttribute));
  }
}

export function editStaticClasses(candidate: ButtonCandidate, edits: TemplateEdit[]): string | null {
  const visual = getStaticButtonVisual(candidate.classes);
  if (!visual) {
    return null;
  }

  const directive = getButtonDirective(candidate);
  editStaticClass(candidate, edits);
  editProjectedIconContent(candidate, edits);
  editStaticButtonType(candidate, edits);
  editApi(candidate, getButtonVisualAttributes(visual, { directive }).join(' '), edits);

  return BUTTON_VISUAL_DIRECTIVE_IMPORTS[directive];
}
