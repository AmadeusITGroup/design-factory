import { TmplAstBoundEvent, TmplAstElement, TmplAstIfBlock, TmplAstNode, TmplAstText } from '@angular/compiler';
import { createTemplateMigrationResult } from '../../shared/template-result';
import {
  findBoundAttribute,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getElementInnerSource,
  getStaticOrInterpolatedClassTokens,
  getStaticClassTokens,
  hasClassBinding,
  replaceElement,
  TemplateEdit,
  TemplateElementMatch
} from '../../shared/template-edits';
import { editTemplateTodos, getTemplateElementIndent, MigrationTodo } from '../../shared/todo-comments';
import { ComponentMigrationTemplateResult, StandaloneImportRequirement } from '../../shared/types';

const TOGGLE_IMPORT_MODULE = '@design-factory/angular/toggle';
const FORM_FIELD_IMPORT_MODULE = '@design-factory/angular/form-field';
const TOGGLE_IMPORT: StandaloneImportRequirement = {
  moduleName: TOGGLE_IMPORT_MODULE,
  symbolName: 'DfToggle'
};
const LABEL_IMPORT: StandaloneImportRequirement = {
  moduleName: FORM_FIELD_IMPORT_MODULE,
  symbolName: 'DfLabel'
};
const FORM_CHECK_LABEL_CLASS = 'form-check-label';
const LEGACY_WRAPPER_CLASSES = new Set(['form-check', 'form-switch']);
const LEGACY_LABEL_CLASSES = new Set([FORM_CHECK_LABEL_CLASS, 'df-form-switch-name', 'df-form-switch-name-disabled']);
const LEGACY_CONTAINER_CLASSES = new Set(['df-form-switch-container']);
const LEGACY_INPUT_CLASSES = new Set([
  'form-check-input',
  'df-form-switch-name',
  'df-switch-primary',
  'df-toggle-primary',
  'df-switch-success'
]);
const LEGACY_STATE_CLASSES = new Set([FORM_CHECK_LABEL_CLASS]);

interface ToggleCandidate {
  wrapper: TmplAstElement;
  labelContent: string | null;
  stateContent: string;
  size: 'sm' | 'lg' | null;
  toggleAttributes: string[];
  labelAttributes: string[];
  labelI18nAttribute: string | null;
  retainedWrapperStartTag: string | null;
  retainedContainer: TmplAstElement | null;
  retainedInput: TmplAstElement | null;
  retainedLabel: TmplAstElement | null;
  removedIndeterminateState: boolean;
  reviewNestedLabelPattern: boolean;
  successVariant: boolean;
  conditionalLabelOutside?: {
    input: TmplAstElement;
    label: TmplAstElement;
    condition: string;
  };
}

function hasOnlyStaticMetadata(
  element: TmplAstElement,
  allowedAttributes: ReadonlySet<string>,
  allowedInputs: ReadonlySet<string> = new Set()
): boolean {
  return (
    element.attributes.every((attribute) => allowedAttributes.has(attribute.name)) &&
    element.inputs.every((input) => allowedInputs.has(input.name)) &&
    element.outputs.length === 0 &&
    element.references.length === 0 &&
    !element.i18n
  );
}

function hasExpectedClasses(
  element: TmplAstElement,
  requiredClasses: ReadonlySet<string>,
  allowedClasses: ReadonlySet<string>
): boolean {
  const classes = getStaticClassTokens(element);
  return (
    [...requiredClasses].every((className) => classes.includes(className)) &&
    classes.every((className) => allowedClasses.has(className))
  );
}

function isWhitespaceTextNode(node: TmplAstNode): boolean {
  return node instanceof TmplAstText && node.value.trim() === '';
}

function getOnlyElementChild(element: TmplAstElement): TmplAstElement | null {
  const elements = element.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
  return elements.length === 1 &&
    element.children.every((child) => child instanceof TmplAstElement || isWhitespaceTextNode(child))
    ? elements[0]
    : null;
}

function getDirectChildren(element: TmplAstElement): TmplAstElement[] | null {
  if (!element.children.every((child) => child instanceof TmplAstElement || isWhitespaceTextNode(child))) {
    return null;
  }
  return element.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
}

function hasPotentialClass(element: TmplAstElement, className: string): boolean {
  if (
    getStaticOrInterpolatedClassTokens(element).includes(className) ||
    hasClassBinding(element, new Set([className]))
  ) {
    return true;
  }

  const classNamePattern = new RegExp(`(?:^|[^\\w-])${className}(?:$|[^\\w-])`);
  return element.inputs.some(
    (input) =>
      (input.name === 'class' || input.name === 'ngClass') &&
      classNamePattern.test(input.valueSpan?.toString() ?? input.sourceSpan.toString())
  );
}

function hasOpaqueClassExpression(element: TmplAstElement): boolean {
  return element.inputs.some((input) => input.name === 'class' || input.name === 'ngClass');
}

function containsLegacyToggleInput(element: TmplAstElement): boolean {
  return /<input\b(?=[^>]*\btype\s*=\s*["']checkbox["'])[^>]*>/s.test(element.sourceSpan.toString());
}

function getLegacyToggleMatches(template: string): TemplateElementMatch[] {
  const matches = findTemplateElementsWithAncestors(template, (element) => {
    if (element.name !== 'div') {
      return false;
    }

    const hasFormCheck = hasPotentialClass(element, 'form-check');
    const hasFormSwitch = hasPotentialClass(element, 'form-switch');
    const directElements = element.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
    const hasDirectLegacyPair =
      !getStaticClassTokens(element).includes('df-form-switch-container') &&
      directElements.some(
        (child) =>
          child.name === 'input' &&
          findTextAttribute(child, 'type')?.value === 'checkbox' &&
          getStaticClassTokens(child).includes('form-check-input')
      ) &&
      directElements.some(
        (child) => child.name === 'label' && getStaticClassTokens(child).includes(FORM_CHECK_LABEL_CLASS)
      );
    return (
      containsLegacyToggleInput(element) &&
      (hasDirectLegacyPair ||
        (hasFormCheck && hasFormSwitch) ||
        (hasOpaqueClassExpression(element) && (hasFormCheck || hasFormSwitch)))
    );
  });
  const scopedMatches = matches.filter((match) => {
    const { element, ancestors } = match;
    if (
      hasPotentialClass(element, 'form-switch') ||
      (hasOpaqueClassExpression(element) && hasPotentialClass(element, 'form-check'))
    ) {
      return true;
    }

    const directElements = element.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
    const input = directElements.find((child) => child.name === 'input');
    const label = directElements.find((child) => child.name === 'label');
    if (!input || !label) {
      return false;
    }
    const inputAssociation =
      findTextAttribute(input, 'id')?.value ?? findTextAttribute(input, 'prefixId')?.value ?? null;
    const labelAssociation =
      findTextAttribute(label, 'for')?.value ?? findTextAttribute(label, 'prefixFor')?.value ?? null;
    const hasDynamicFormCheckAncestor = ancestors.some(
      (ancestor) => hasOpaqueClassExpression(ancestor) && hasPotentialClass(ancestor, 'form-check')
    );
    return !!inputAssociation && inputAssociation === labelAssociation && hasDynamicFormCheckAncestor;
  });

  return scopedMatches.filter(
    (match) =>
      !scopedMatches.some(
        (nested) =>
          nested !== match &&
          nested.element.sourceSpan.start.offset > match.element.sourceSpan.start.offset &&
          nested.element.sourceSpan.end.offset < match.element.sourceSpan.end.offset
      )
  );
}

function getSizeFromAncestors(ancestors: TmplAstElement[]): 'sm' | 'lg' | null | undefined {
  const sizeClasses = new Set(['form-sm', 'form-lg']);
  const hasDynamicSize = ancestors.some(
    (ancestor) =>
      hasClassBinding(ancestor, sizeClasses) ||
      ancestor.inputs.some(
        (input) =>
          (input.name === 'class' || input.name === 'ngClass') &&
          /(?:^|[^\w-])form-(?:sm|lg)(?:$|[^\w-])/.test(input.valueSpan?.toString() ?? input.sourceSpan.toString())
      )
  );
  if (hasDynamicSize) {
    return undefined;
  }

  const classes = ancestors.flatMap((ancestor) => getStaticClassTokens(ancestor));
  const hasSmall = classes.includes('form-sm');
  const hasLarge = classes.includes('form-lg');
  return hasSmall === hasLarge ? (hasSmall ? undefined : null) : hasSmall ? 'sm' : 'lg';
}

function getDynamicSizeAttribute(elements: TmplAstElement[]): string | null {
  const dynamicSizes = elements.flatMap((element) =>
    element.inputs
      .filter((input) => input.name === 'class' || input.name === 'ngClass')
      .flatMap((input) => {
        const expression = input.valueSpan?.toString() ?? input.sourceSpan.toString();
        return [...expression.matchAll(/['"]?form-(sm|lg)['"]?\s*:\s*([^,}]+)/g)].map(
          (match) => `[size]="${match[2].trim()} ? '${match[1]}' : undefined"`
        );
      })
  );
  const uniqueSizes = [...new Set(dynamicSizes)];
  return uniqueSizes.length === 1 ? uniqueSizes[0] : null;
}

function getCanonicalCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  const wrapperClasses = getStaticClassTokens(wrapper);
  const wrapperSize = wrapperClasses.includes('form-switch-sm') ? 'sm' : null;
  if (
    hasStructuralDirective ||
    ![...LEGACY_WRAPPER_CLASSES].every((className) => wrapperClasses.includes(className)) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const label = getOnlyElementChild(wrapper);
  if (
    !label ||
    label.name !== 'label' ||
    !getStaticClassTokens(label).includes('df-form-switch-name') ||
    !hasOnlyStaticMetadata(
      label,
      new Set(['class', 'for', 'id', 'title', 'prefixFor']),
      new Set(['title', 'prefixFor'])
    )
  ) {
    return null;
  }

  const container = label.children.find(
    (child): child is TmplAstElement =>
      child instanceof TmplAstElement && getStaticClassTokens(child).includes('df-form-switch-container')
  );
  if (!container) {
    return null;
  }

  const name = label.sourceSpan.start.file.content
    .slice(label.startSourceSpan.end.offset, container.startSourceSpan.start.offset)
    .trim();
  if (
    !name ||
    container.name !== 'div' ||
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !hasOnlyStaticMetadata(container, new Set(['class'])) ||
    label.children.slice(label.children.indexOf(container) + 1).some((child) => !isWhitespaceTextNode(child))
  ) {
    return null;
  }

  const children = getDirectChildren(container);
  if (!children || children.length !== 2 || children[0].name !== 'input' || children[1].name !== 'span') {
    return null;
  }

  const [input, state] = children;
  if (
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !hasExpectedClasses(input, new Set(['form-check-input']), LEGACY_INPUT_CLASSES) ||
    !hasSupportedStandardMetadata(input, label) ||
    !hasSupportedFormBindings(input) ||
    !hasExpectedClasses(state, LEGACY_STATE_CLASSES, LEGACY_STATE_CLASSES) ||
    !hasOnlyStaticMetadata(state, new Set(['class']))
  ) {
    return null;
  }

  const ancestorSize = getSizeFromAncestors(ancestors);
  if (ancestorSize === undefined || (wrapperSize && ancestorSize && wrapperSize !== ancestorSize)) {
    return null;
  }

  return {
    wrapper,
    labelContent: name,
    stateContent: getElementInnerSource(state).trim(),
    size: wrapperSize ?? ancestorSize,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: label.attributes
      .filter((attribute) => attribute.name === 'id' || attribute.name === 'title')
      .map((attribute) => attribute.sourceSpan.toString())
      .concat(label.inputs.filter((input) => input.name === 'title').map((input) => input.sourceSpan.toString()))
      .concat(
        (() => {
          const classes = getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className));
          return classes.length > 0 ? [`class="${classes.join(' ')}"`] : [];
        })()
      ),
    labelI18nAttribute: null,
    retainedWrapperStartTag: wrapperClasses.some(
      (className) => !LEGACY_WRAPPER_CLASSES.has(className) && className !== 'form-switch-sm'
    )
      ? getRetainedStartTag(wrapper, new Set([...LEGACY_WRAPPER_CLASSES, 'form-switch-sm']))
      : null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: false,
    reviewNestedLabelPattern: false,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getNestedLabelContentCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  const wrapperClasses = getStaticClassTokens(wrapper);
  const allowedWrapperClasses = new Set([...LEGACY_WRAPPER_CLASSES, 'form-switch-sm']);
  if (
    hasStructuralDirective ||
    !hasExpectedClasses(wrapper, LEGACY_WRAPPER_CLASSES, allowedWrapperClasses) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const label = getOnlyElementChild(wrapper);
  if (
    !label ||
    label.name !== 'label' ||
    !hasExpectedClasses(
      label,
      new Set([FORM_CHECK_LABEL_CLASS, 'df-form-switch-name']),
      new Set([...LEGACY_LABEL_CLASSES, 'd-inline-block'])
    ) ||
    !hasOnlyStaticMetadata(label, new Set(['class', 'prefixFor']))
  ) {
    return null;
  }

  const labelElements = label.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
  if (
    labelElements.length !== 2 ||
    labelElements[0].name !== 'span' ||
    label.children.some((child) => !labelElements.includes(child as TmplAstElement) && !isWhitespaceTextNode(child))
  ) {
    return null;
  }

  const [name, container] = labelElements;
  if (
    container.name !== 'div' ||
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !hasOnlyStaticMetadata(container, new Set(['class']))
  ) {
    return null;
  }

  const inputs = container.children.filter(
    (child): child is TmplAstElement => child instanceof TmplAstElement && child.name === 'input'
  );
  if (inputs.length !== 1) {
    return null;
  }

  const input = inputs[0];
  const allowedInputAttributes = new Set([
    'class',
    'type',
    'name',
    'role',
    'disabled',
    'checked',
    'required',
    'analyticEvent',
    'prefixId'
  ]);
  const allowedInputBindings = new Set([
    'name',
    'formField',
    'formControl',
    'formControlName',
    'ngModel',
    'disabled',
    'checked',
    'required'
  ]);
  const role = findTextAttribute(input, 'role');
  if (
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !hasExpectedClasses(input, new Set(['form-check-input']), LEGACY_INPUT_CLASSES) ||
    (role && role.value !== 'switch') ||
    input.attributes.some(
      (attribute) => !allowedInputAttributes.has(attribute.name) && !attribute.name.startsWith('data-')
    ) ||
    input.inputs.some((binding) => !allowedInputBindings.has(binding.name)) ||
    input.references.length > 0 ||
    !!input.i18n ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }

  const content = getElementInnerSource(container);
  const contentStart = container.startSourceSpan.end.offset;
  const inputStart = input.sourceSpan.start.offset - contentStart;
  const inputEnd = input.sourceSpan.end.offset - contentStart;
  const stateContent = `${content.slice(0, inputStart)}${content.slice(inputEnd)}`.trim();
  const ancestorSize = getSizeFromAncestors(ancestors);
  const wrapperSize = wrapperClasses.includes('form-switch-sm') ? 'sm' : null;
  if (ancestorSize === undefined || (wrapperSize && ancestorSize && ancestorSize !== wrapperSize)) {
    return null;
  }
  const remainingLabelClasses = getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className));

  return {
    wrapper,
    labelContent: name.sourceSpan.toString(),
    stateContent,
    size: wrapperSize ?? ancestorSize,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: remainingLabelClasses.length > 0 ? [`class="${remainingLabelClasses.join(' ')}"`] : [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: false,
    reviewNestedLabelPattern: true,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getContainerLabelContentCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  const wrapperClasses = getStaticClassTokens(wrapper);
  if (
    hasStructuralDirective ||
    ![...LEGACY_WRAPPER_CLASSES].every((className) => wrapperClasses.includes(className)) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const label = getOnlyElementChild(wrapper);
  if (
    !label ||
    label.name !== 'label' ||
    !getStaticClassTokens(label).includes('df-form-switch-name') ||
    !hasOnlyStaticMetadata(label, new Set(['class', 'prefixFor']))
  ) {
    return null;
  }

  const container = getOnlyElementChild(label);
  if (
    !container ||
    !['div', 'span'].includes(container.name) ||
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !hasOnlyStaticMetadata(container, new Set(['class']))
  ) {
    return null;
  }

  const children = getDirectChildren(container);
  if (!children || children.length !== 2 || children[0].name !== 'input' || children[1].name !== 'span') {
    return null;
  }

  const [input, name] = children;
  const allowedInputAttributes = new Set([
    'class',
    'type',
    'name',
    'role',
    'formControlName',
    'disabled',
    'checked',
    'required',
    'analyticEvent',
    'prefixId'
  ]);
  const allowedInputBindings = new Set([
    'name',
    'formField',
    'formControl',
    'ngModel',
    'disabled',
    'checked',
    'required'
  ]);
  const role = findTextAttribute(input, 'role');
  if (
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !hasExpectedClasses(input, new Set(['form-check-input']), LEGACY_INPUT_CLASSES) ||
    (role && role.value !== 'switch') ||
    input.attributes.some(
      (attribute) => !allowedInputAttributes.has(attribute.name) && !attribute.name.startsWith('data-')
    ) ||
    input.inputs.some((binding) => !allowedInputBindings.has(binding.name)) ||
    input.references.length > 0 ||
    !!input.i18n ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }

  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }
  const remainingWrapperClasses = getStaticClassTokens(wrapper).filter(
    (className) => !LEGACY_WRAPPER_CLASSES.has(className)
  );
  const remainingLabelClasses = getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className));

  return {
    wrapper,
    labelContent: name.sourceSpan.toString(),
    stateContent: '',
    size,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: remainingLabelClasses.length > 0 ? [`class="${remainingLabelClasses.join(' ')}"`] : [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: remainingWrapperClasses.length > 0 ? getRetainedWrapperStartTag(wrapper) : null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: false,
    reviewNestedLabelPattern: true,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getAriaLabelledStateCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  if (
    hasStructuralDirective ||
    !hasExpectedClasses(wrapper, LEGACY_WRAPPER_CLASSES, LEGACY_WRAPPER_CLASSES) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const label = getOnlyElementChild(wrapper);
  const container = label ? getOnlyElementChild(label) : null;
  const children = container ? getDirectChildren(container) : null;
  if (
    !label ||
    label.name !== 'label' ||
    !getStaticClassTokens(label).includes('df-form-switch-name') ||
    !hasOnlyStaticMetadata(label, new Set(['class', 'for', 'prefixFor'])) ||
    !container ||
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !hasOnlyStaticMetadata(container, new Set(['class'])) ||
    !children ||
    children.length !== 2 ||
    children[0].name !== 'input' ||
    children[1].name !== 'span'
  ) {
    return null;
  }

  const [input, state] = children;
  if (
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !findTextAttribute(input, 'aria-label') ||
    !hasSupportedStandardMetadata(input, null) ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }

  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }

  return {
    wrapper,
    labelContent: null,
    stateContent: state.sourceSpan.toString(),
    size,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: true,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getLabelLessNestedCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  const wrapperClasses = getStaticClassTokens(wrapper);
  if (
    hasStructuralDirective ||
    ![...LEGACY_WRAPPER_CLASSES].every((className) => wrapperClasses.includes(className)) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const label = getOnlyElementChild(wrapper);
  const container = label ? getOnlyElementChild(label) : null;
  const input = container ? getOnlyElementChild(container) : null;
  if (
    !label ||
    label.name !== 'label' ||
    !getStaticClassTokens(label).includes('df-form-switch-name') ||
    !hasOnlyStaticMetadata(label, new Set(['class'])) ||
    !container ||
    !['div', 'span'].includes(container.name) ||
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !hasOnlyStaticMetadata(container, new Set(['class'])) ||
    !input ||
    input.name !== 'input' ||
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !getStaticClassTokens(input).includes('form-check-input') ||
    !hasSupportedStandardMetadata(input, null) ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }

  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }
  const extraWrapperClasses = wrapperClasses.filter((className) => !LEGACY_WRAPPER_CLASSES.has(className));

  return {
    wrapper,
    labelContent: null,
    stateContent: '',
    size,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: extraWrapperClasses.length > 0 ? getRetainedWrapperStartTag(wrapper) : null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: false,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getSiblingContainerCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  const wrapperClasses = getStaticClassTokens(wrapper);
  if (
    hasStructuralDirective ||
    ![...LEGACY_WRAPPER_CLASSES].every((className) => wrapperClasses.includes(className)) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const elements = getDirectChildren(wrapper);
  if (!elements || elements.length !== 2) {
    return null;
  }
  const label = elements.find((element) => element.name === 'label');
  const container = elements.find((element) => getStaticClassTokens(element).includes('df-form-switch-container'));
  if (
    !label ||
    !container ||
    !getStaticClassTokens(label).includes(FORM_CHECK_LABEL_CLASS) ||
    !hasOnlyStaticMetadata(label, new Set(['class', 'for', 'prefixFor', 'title']), new Set(['title'])) ||
    !hasOnlyStaticMetadata(container, new Set(['class']))
  ) {
    return null;
  }

  const children = getDirectChildren(container);
  if (!children || children.length !== 2 || children[0].name !== 'input' || children[1].name !== 'span') {
    return null;
  }
  const [input, state] = children;
  if (
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !getStaticClassTokens(input).includes('form-check-input') ||
    !hasSupportedStandardMetadata(input, label) ||
    !hasSupportedFormBindings(input) ||
    !getStaticClassTokens(state).includes(FORM_CHECK_LABEL_CLASS)
  ) {
    return null;
  }

  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }
  const labelClasses = getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className));

  return {
    wrapper,
    labelContent: getElementInnerSource(label),
    stateContent: getElementInnerSource(state).trim(),
    size,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: labelClasses.length > 0 ? [`class="${labelClasses.join(' ')}"`] : [],
    labelI18nAttribute: getI18nAttribute(label),
    retainedWrapperStartTag: getRetainedWrapperStartTag(wrapper),
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: false,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getNestedInputThenLabelCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  const wrapperClasses = getStaticClassTokens(wrapper);
  if (
    hasStructuralDirective ||
    ![...LEGACY_WRAPPER_CLASSES].every((className) => wrapperClasses.includes(className)) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }

  const label = getOnlyElementChild(wrapper);
  if (
    !label ||
    label.name !== 'label' ||
    !getStaticClassTokens(label).includes(FORM_CHECK_LABEL_CLASS) ||
    !hasOnlyStaticMetadata(label, new Set(['class', 'prefixFor']), new Set(['prefixFor']))
  ) {
    return null;
  }
  const labelElements = getDirectChildren(label);
  if (!labelElements || labelElements.length !== 2) {
    return null;
  }
  const [container, name] = labelElements;
  const input = getOnlyElementChild(container);
  if (
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !hasOnlyStaticMetadata(container, new Set(['class'])) ||
    !input ||
    input.name !== 'input' ||
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !getStaticClassTokens(input).includes('form-check-input') ||
    !hasSupportedStandardMetadata(input, null) ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }
  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }
  const wrapperClassesToKeep = wrapperClasses.filter((className) => !LEGACY_WRAPPER_CLASSES.has(className));
  const labelClasses = getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className));

  return {
    wrapper,
    labelContent: name.sourceSpan.toString(),
    stateContent: '',
    size,
    toggleAttributes: getStandardToggleAttributes(input),
    labelAttributes: labelClasses.length > 0 ? [`class="${labelClasses.join(' ')}"`] : [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: wrapperClassesToKeep.length > 0 ? getRetainedWrapperStartTag(wrapper) : null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: true,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getNestedInputWithSiblingStateCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  if (
    hasStructuralDirective ||
    !hasExpectedClasses(wrapper, LEGACY_WRAPPER_CLASSES, LEGACY_WRAPPER_CLASSES) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']))
  ) {
    return null;
  }
  const elements = getDirectChildren(wrapper);
  if (!elements || elements.length !== 2 || elements[0].name !== 'label' || elements[1].name !== 'span') {
    return null;
  }
  const [label, state] = elements;
  const container = getOnlyElementChild(label);
  const input = container ? getOnlyElementChild(container) : null;
  if (
    !container ||
    !getStaticClassTokens(container).includes('df-form-switch-container') ||
    !input ||
    input.name !== 'input' ||
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !hasSupportedStandardMetadata(input, null) ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }
  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }
  const containerMetadata = [
    ...container.attributes
      .filter(
        (attribute) =>
          attribute.name !== 'class' &&
          !input.attributes.some((inputAttribute) => inputAttribute.name === attribute.name) &&
          !input.inputs.some((inputBinding) => inputBinding.name === attribute.name)
      )
      .map((attribute) => attribute.sourceSpan.toString()),
    ...container.inputs
      .filter(
        (binding) =>
          !input.attributes.some((inputAttribute) => inputAttribute.name === binding.name) &&
          !input.inputs.some((inputBinding) => inputBinding.name === binding.name)
      )
      .map((input) => input.sourceSpan.toString())
  ];

  return {
    wrapper,
    labelContent: null,
    stateContent: getElementInnerSource(state).trim(),
    size,
    toggleAttributes: [...getStandardToggleAttributes(input), ...containerMetadata],
    labelAttributes: [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: null,
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: false,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getConditionalUnlabelledCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, hasStructuralDirective } = match;
  if (
    hasStructuralDirective ||
    !hasExpectedClasses(wrapper, new Set(['form-check', 'form-sm']), new Set(['form-check', 'form-sm'])) ||
    !hasOnlyStaticMetadata(wrapper, new Set(['class']), new Set(['ngClass']))
  ) {
    return null;
  }

  const ifBlocks = wrapper.children.filter((child): child is TmplAstIfBlock => child instanceof TmplAstIfBlock);
  if (ifBlocks.length !== 1 || ifBlocks[0].branches.length !== 1) {
    return null;
  }

  const branch = ifBlocks[0].branches[0];
  const branchElements = branch.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
  if (branchElements.length !== 1) {
    return null;
  }

  const span = branchElements[0];
  const input = getOnlyElementChild(span);
  const indeterminate = input ? findBoundAttribute(input, 'indeterminate') : null;
  const tooltip = input ? findBoundAttribute(input, 'ngbTooltip') : null;
  const click = input?.outputs.find((output) => output.name === 'click');
  if (
    span.name !== 'span' ||
    !input ||
    input.name !== 'input' ||
    !hasExpectedClasses(span, new Set(['form-sm']), new Set(['form-sm'])) ||
    !hasOnlyStaticMetadata(span, new Set(['class'])) ||
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !getStaticClassTokens(input).includes('form-check-input') ||
    !indeterminate ||
    !tooltip ||
    !click ||
    input.attributes.some((attribute) => !['class', 'type', 'placement'].includes(attribute.name)) ||
    input.inputs.some(
      (binding) => !['ngClass', 'checked', 'indeterminate', 'disabled', 'ngbTooltip'].includes(binding.name)
    ) ||
    input.outputs.some((output) => output.name !== 'click') ||
    input.references.length > 0 ||
    !!input.i18n
  ) {
    return null;
  }

  const extraInputClasses = getStaticClassTokens(input).filter((className) => !LEGACY_INPUT_CLASSES.has(className));
  const toggleAttributes = [
    ...input.attributes
      .filter((attribute) => attribute.name !== 'class' && attribute.name !== 'type')
      .map((attribute) => ({ start: attribute.sourceSpan.start.offset, text: attribute.sourceSpan.toString() })),
    ...input.inputs
      .filter((binding) => binding.name !== 'indeterminate')
      .map((binding) => ({ start: binding.sourceSpan.start.offset, text: binding.sourceSpan.toString() })),
    ...input.outputs.map((output) => ({
      start: output.sourceSpan.start.offset,
      text: `(checkedChange)="${getEventHandlerText(output)}"`
    }))
  ]
    .sort((first, second) => first.start - second.start)
    .map(({ text }) => text);
  if (extraInputClasses.length > 0) {
    toggleAttributes.unshift(`class="${extraInputClasses.join(' ')}"`);
  }

  return {
    wrapper,
    labelContent: null,
    stateContent: '',
    size: 'sm',
    toggleAttributes,
    labelAttributes: [],
    labelI18nAttribute: null,
    retainedWrapperStartTag: getRetainedWrapperStartTag(wrapper),
    retainedContainer: null,
    retainedInput: span,
    retainedLabel: null,
    removedIndeterminateState: true,
    reviewNestedLabelPattern: false,
    successVariant: false
  };
}

function getConditionalDirectCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const { element: wrapper, ancestors, hasStructuralDirective } = match;
  if (hasStructuralDirective || !hasPotentialClass(wrapper, 'form-check')) {
    return null;
  }
  const ifBlocks = wrapper.children.filter(
    (child): child is TmplAstIfBlock =>
      child instanceof TmplAstIfBlock &&
      child.branches.length === 1 &&
      child.branches[0].children.some(
        (branchChild) => branchChild instanceof TmplAstElement && branchChild.name === 'input'
      )
  );
  const label = wrapper.children.find(
    (child): child is TmplAstElement => child instanceof TmplAstElement && child.name === 'label'
  );
  if (ifBlocks.length !== 1 || !label) {
    return null;
  }
  const branch = ifBlocks[0].branches[0];
  const input = branch.children.find(
    (child): child is TmplAstElement => child instanceof TmplAstElement && child.name === 'input'
  );
  if (
    !input ||
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    !getStaticClassTokens(input).includes('form-check-input') ||
    !hasSupportedStandardMetadata(input, label, true) ||
    !hasSupportedFormBindings(input)
  ) {
    return null;
  }
  const condition = branch.startSourceSpan
    .toString()
    .match(/@if\s*\(([\s\S]*)\)\s*\{/)?.[1]
    ?.trim();
  if (!condition) {
    return null;
  }
  const size = getSizeFromAncestors(ancestors);
  if (size === undefined) {
    return null;
  }
  const labelClasses = getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className));

  return {
    wrapper,
    labelContent: getElementInnerSource(label),
    stateContent: '',
    size,
    toggleAttributes: getStandardToggleAttributes(input, false, true),
    labelAttributes: [
      ...label.attributes
        .filter((attribute) => attribute.name !== 'class' && attribute.name !== 'for' && attribute.name !== 'prefixFor')
        .map((attribute) => attribute.sourceSpan.toString()),
      ...label.inputs
        .filter((input) => !['for', 'prefixFor', 'class', 'ngClass'].includes(input.name))
        .map((input) => input.sourceSpan.toString()),
      ...label.outputs.map((output) => output.sourceSpan.toString()),
      ...(labelClasses.length > 0 ? [`class="${labelClasses.join(' ')}"`] : [])
    ],
    labelI18nAttribute: getI18nAttribute(label),
    retainedWrapperStartTag: getRetainedWrapperStartTag(wrapper),
    retainedContainer: null,
    retainedInput: null,
    retainedLabel: null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: false,
    successVariant: getStaticClassTokens(input).includes('df-switch-success'),
    conditionalLabelOutside: { input, label, condition }
  };
}

function getEventHandlerText(output: TmplAstBoundEvent): string {
  const content = output.sourceSpan.start.file.content;
  return content.slice(output.handlerSpan.start.offset, output.handlerSpan.end.offset);
}

function migrateChangeHandler(output: TmplAstBoundEvent, preserveNativeEvent = false): string {
  return `(${preserveNativeEvent ? 'change' : 'checkedChange'})="${getEventHandlerText(output)}"`;
}

function getI18nAttribute(element: TmplAstElement): string | null {
  if (!element.i18n) {
    return null;
  }
  return (
    element.startSourceSpan.toString().match(/(?:^|\s)(i18n(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)(?=\s|>)/)?.[1] ??
    'i18n'
  );
}

interface StandardToggleElements {
  input: TmplAstElement;
  label: TmplAstElement | null;
  nestedContainer: TmplAstElement | null;
  extraContent: boolean;
}

function getStandardToggleElements(match: TemplateElementMatch): StandardToggleElements | null {
  const { element: wrapper, hasStructuralDirective } = match;
  const wrapperElementChildren = wrapper.children.filter(
    (child): child is TmplAstElement => child instanceof TmplAstElement
  );
  const hasDirectLegacyPair =
    wrapperElementChildren.some(
      (child) =>
        child.name === 'input' &&
        findTextAttribute(child, 'type')?.value === 'checkbox' &&
        getStaticClassTokens(child).includes('form-check-input')
    ) &&
    wrapperElementChildren.some(
      (child) => child.name === 'label' && getStaticClassTokens(child).includes(FORM_CHECK_LABEL_CLASS)
    );
  if (hasStructuralDirective || (!hasPotentialClass(wrapper, 'form-check') && !hasDirectLegacyPair)) {
    return null;
  }
  const nestedContainer =
    wrapperElementChildren.length === 1 &&
    wrapperElementChildren[0].name === 'div' &&
    getStaticClassTokens(wrapperElementChildren[0]).includes('df-form-switch-container') &&
    hasOnlyStaticMetadata(wrapperElementChildren[0], new Set(['class']))
      ? wrapperElementChildren[0]
      : null;
  const contentHost = nestedContainer ?? wrapper;
  const children = contentHost.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
  const input = children?.find((child) => child.name === 'input');
  const label = children.find((child) => child.name === 'label') ?? null;
  const inputClasses = input ? getStaticClassTokens(input) : [];
  const inputId = input ? findTextAttribute(input, 'id')?.value : null;
  const labelFor = label ? findTextAttribute(label, 'for')?.value : null;
  if (
    !input ||
    children.filter((child) => child.name === 'input').length !== 1 ||
    children.filter((child) => child.name === 'label').length > 1 ||
    findTextAttribute(input, 'type')?.value !== 'checkbox' ||
    (inputClasses.length > 0 && !inputClasses.includes('form-check-input')) ||
    (inputClasses.length === 0 && (!inputId || inputId !== labelFor)) ||
    (label && !getStaticClassTokens(label).includes(FORM_CHECK_LABEL_CLASS)) ||
    input.references.length > 0 ||
    (label?.references.length ?? 0) > 0 ||
    input.i18n ||
    (label?.outputs.length ?? 0) > 0
  ) {
    return null;
  }
  const extraContent = contentHost.children.some(
    (child) => child !== input && child !== label && !isWhitespaceTextNode(child)
  );
  return { input, label, nestedContainer, extraContent };
}

function hasSupportedStandardMetadata(
  input: TmplAstElement,
  label: TmplAstElement | null,
  allowUnboundName = false
): boolean {
  const allowedInputAttributes = new Set([
    'class',
    'type',
    'id',
    'name',
    'role',
    'formControlName',
    'disabled',
    'checked',
    'required',
    'value',
    'prefixId',
    'placement',
    'analyticEvent',
    'aria-label'
  ]);
  const allowedInputBindings = new Set([
    'id',
    'prefixId',
    'name',
    'formField',
    'formControl',
    'formControlName',
    'ngModel',
    'disabled',
    'checked',
    'required',
    'indeterminate',
    'class',
    'ngClass',
    'ngbTooltip'
  ]);
  const role = findTextAttribute(input, 'role');
  return !(
    (role && role.value !== 'switch') ||
    input.attributes.some(
      (attribute) => !allowedInputAttributes.has(attribute.name) && !attribute.name.startsWith('data-')
    ) ||
    input.inputs.some(
      (binding) =>
        !allowedInputBindings.has(binding.name) ||
        (binding.name === 'name' && !allowUnboundName && !findBoundAttribute(input, 'ngModel'))
    ) ||
    (label?.inputs.some((input) => !['for', 'prefixFor', 'title', 'class', 'ngClass'].includes(input.name)) ?? false)
  );
}

function hasSupportedFormBindings(input: TmplAstElement): boolean {
  const formBindings = [
    findTextAttribute(input, 'formControlName'),
    findBoundAttribute(input, 'formField'),
    findBoundAttribute(input, 'formControl'),
    findBoundAttribute(input, 'formControlName'),
    findBoundAttribute(input, 'ngModel')
  ].filter(Boolean);
  const ngModel = findBoundAttribute(input, 'ngModel');
  const ngModelChange = input.outputs.find((output) => output.name === 'ngModelChange');
  const hasUnsupportedOutputs = input.outputs.some(
    (output) => output.name !== 'ngModelChange' && output.name !== 'change' && output.name !== 'click'
  );
  if (formBindings.length > 1 || (!!ngModelChange && !ngModel) || hasUnsupportedOutputs) {
    return false;
  }

  const hasFormBinding = formBindings.length === 1;
  const hasRequired = !!findTextAttribute(input, 'required') || !!findBoundAttribute(input, 'required');
  return !hasRequired || hasFormBinding;
}

function getStandardToggleAttributes(
  input: TmplAstElement,
  preserveName = true,
  preserveNativeChangeEvent = false
): string[] {
  const change = input.outputs.find((output) => output.name === 'change');
  const migratedChange = change ? migrateChangeHandler(change, preserveNativeChangeEvent) : null;
  const click = input.outputs.find((output) => output.name === 'click');
  const ngModel = findBoundAttribute(input, 'ngModel');
  const ngModelChange = input.outputs.find((output) => output.name === 'ngModelChange');
  const hasSeparateNgModelChange =
    !!ngModelChange &&
    !!ngModel &&
    (ngModel.sourceSpan.start.offset !== ngModelChange.sourceSpan.start.offset ||
      ngModel.sourceSpan.end.offset !== ngModelChange.sourceSpan.end.offset);

  return [
    ...input.attributes
      .filter(
        (attribute) =>
          [
            ...(preserveName ? ['name'] : []),
            'formControlName',
            'disabled',
            'checked',
            'required',
            'placement',
            'analyticEvent',
            'aria-label'
          ].includes(attribute.name) || attribute.name.startsWith('data-')
      )
      .map((attribute) => ({
        start: attribute.sourceSpan.start.offset,
        text:
          attribute.name === 'checked'
            ? '[checked]="true"'
            : attribute.name === 'disabled' || attribute.name === 'required'
              ? attribute.name
              : attribute.sourceSpan.toString()
      })),
    ...input.inputs
      .filter(
        (input) =>
          input.name !== 'id' &&
          input.name !== 'prefixId' &&
          input.name !== 'indeterminate' &&
          (preserveName || input.name !== 'name')
      )
      .map((input) => ({
        start: input.sourceSpan.start.offset,
        text:
          input.name === 'checked' && input.sourceSpan.toString().startsWith('[attr.checked]')
            ? input.sourceSpan.toString().replace('[attr.checked]', '[checked]')
            : input.sourceSpan.toString()
      })),
    ...(migratedChange && change ? [{ start: change.sourceSpan.start.offset, text: migratedChange }] : []),
    ...(hasSeparateNgModelChange && ngModelChange
      ? [{ start: ngModelChange.sourceSpan.start.offset, text: ngModelChange.sourceSpan.toString() }]
      : []),
    ...(click ? [{ start: click.sourceSpan.start.offset, text: click.sourceSpan.toString() }] : [])
  ]
    .sort((first, second) => first.start - second.start)
    .map(({ text }) => text);
}

function getRetainedStartTag(element: TmplAstElement, legacyClasses: Set<string>): string {
  const startTag = element.startSourceSpan.toString();
  const classAttribute = findTextAttribute(element, 'class');
  const remainingClasses = getStaticClassTokens(element).filter((className) => !legacyClasses.has(className));
  if (!classAttribute) {
    return startTag;
  }

  const relativeStart = classAttribute.sourceSpan.start.offset - element.startSourceSpan.start.offset;
  const relativeEnd = classAttribute.sourceSpan.end.offset - element.startSourceSpan.start.offset;
  const replacement = remainingClasses.length > 0 ? `class="${remainingClasses.join(' ')}"` : '';
  return `${startTag.slice(0, relativeStart)}${replacement}${startTag.slice(relativeEnd)}`.replace(/\s+>/, '>');
}

function getRetainedWrapperStartTag(wrapper: TmplAstElement): string {
  return getRetainedStartTag(wrapper, LEGACY_WRAPPER_CLASSES);
}

function getStandardCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  const elements = getStandardToggleElements(match);
  if (!elements || !hasSupportedStandardMetadata(elements.input, elements.label)) {
    return null;
  }
  const { input, label, nestedContainer, extraContent } = elements;
  const toggleAttributes = hasSupportedFormBindings(input) ? getStandardToggleAttributes(input) : null;
  const size = getSizeFromAncestors(match.ancestors);
  const dynamicSizeAttribute = getDynamicSizeAttribute([match.element, ...match.ancestors]);
  if (!toggleAttributes || (size === undefined && !dynamicSizeAttribute)) {
    return null;
  }
  if (dynamicSizeAttribute) {
    toggleAttributes.push(dynamicSizeAttribute);
  }
  const extraWrapperClasses = getStaticClassTokens(match.element).filter(
    (className) => !LEGACY_WRAPPER_CLASSES.has(className)
  );
  const extraInputClasses = getStaticClassTokens(input).filter((className) => !LEGACY_INPUT_CLASSES.has(className));
  const retainWrapper =
    match.element.attributes.some((attribute) => attribute.name !== 'class') ||
    match.element.inputs.length > 0 ||
    match.element.outputs.length > 0 ||
    match.element.references.length > 0 ||
    !!match.element.i18n ||
    nestedContainer ||
    extraContent;
  const retainContainer =
    !!nestedContainer &&
    (extraContent ||
      getStaticClassTokens(nestedContainer).some((className) => !LEGACY_CONTAINER_CLASSES.has(className)));
  const toggleClasses = [...extraInputClasses, ...(!retainWrapper ? extraWrapperClasses : [])];
  if (toggleClasses.length > 0) {
    toggleAttributes.unshift(`class="${toggleClasses.join(' ')}"`);
  }
  return {
    wrapper: match.element,
    labelContent: label ? getElementInnerSource(label) : null,
    stateContent: '',
    size: size ?? null,
    toggleAttributes,
    labelAttributes: [
      ...(label?.attributes ?? [])
        .filter((attribute) => attribute.name !== 'class' && attribute.name !== 'for' && attribute.name !== 'prefixFor')
        .map((attribute) => attribute.sourceSpan.toString()),
      ...(label?.inputs ?? [])
        .filter((input) => input.name !== 'for' && input.name !== 'prefixFor')
        .map((input) => input.sourceSpan.toString()),
      ...(label?.outputs ?? []).map((output) => output.sourceSpan.toString()),
      ...(() => {
        const extraClasses = label
          ? getStaticClassTokens(label).filter((className) => !LEGACY_LABEL_CLASSES.has(className))
          : [];
        return extraClasses.length > 0 ? [`class="${extraClasses.join(' ')}"`] : [];
      })()
    ],
    labelI18nAttribute: label ? getI18nAttribute(label) : null,
    retainedWrapperStartTag: retainWrapper ? getRetainedWrapperStartTag(match.element) : null,
    retainedContainer: retainContainer ? nestedContainer : null,
    retainedInput: retainWrapper && (!nestedContainer || extraContent || retainContainer) ? input : null,
    retainedLabel: retainWrapper && (!nestedContainer || extraContent || retainContainer) ? label : null,
    removedIndeterminateState: !!findBoundAttribute(input, 'indeterminate'),
    reviewNestedLabelPattern: false,
    successVariant: getStaticClassTokens(input).includes('df-switch-success')
  };
}

function getToggleCandidate(match: TemplateElementMatch): ToggleCandidate | null {
  return (
    getCanonicalCandidate(match) ??
    getNestedLabelContentCandidate(match) ??
    getAriaLabelledStateCandidate(match) ??
    getContainerLabelContentCandidate(match) ??
    getLabelLessNestedCandidate(match) ??
    getSiblingContainerCandidate(match) ??
    getNestedInputThenLabelCandidate(match) ??
    getNestedInputWithSiblingStateCandidate(match) ??
    getConditionalUnlabelledCandidate(match) ??
    getConditionalDirectCandidate(match) ??
    getStandardCandidate(match)
  );
}

function getUnusedToggleReference(template: string, nextReferenceIndex: number): [string, number] {
  const existingReferences = new Set(
    [...template.matchAll(/(?:^|\s)(?:#|ref-)([A-Za-z_$][\w$-]*)(?=\s|=|>)/g)].map((match) => match[1])
  );
  let index = nextReferenceIndex;
  let reference = `dfToggle${index}`;
  while (existingReferences.has(reference)) {
    index++;
    reference = `dfToggle${index}`;
  }
  return [reference, index + 1];
}

function renderCandidate(candidate: ToggleCandidate, reference: string): string {
  const indentation = getTemplateElementIndent(candidate.wrapper);
  const toggleAttributes = [
    `#${reference}`,
    ...candidate.toggleAttributes,
    candidate.size ? `size="${candidate.size}"` : null
  ]
    .filter((attribute): attribute is string => !!attribute)
    .join(' ');
  const labelAttributes = `${candidate.labelI18nAttribute ? ` ${candidate.labelI18nAttribute}` : ''} [for]="${reference}"`;
  const renderedLabelAttributes = `${labelAttributes}${
    candidate.labelAttributes.length > 0 ? ` ${candidate.labelAttributes.join(' ')}` : ''
  }`;
  const toggle = candidate.stateContent
    ? `<df-toggle ${toggleAttributes}>${candidate.stateContent}</df-toggle>`
    : `<df-toggle ${toggleAttributes} />`;
  const label =
    candidate.labelContent === null ? null : `<df-label${renderedLabelAttributes}>${candidate.labelContent}</df-label>`;
  if (candidate.conditionalLabelOutside && label) {
    const { input, label: originalLabel, condition } = candidate.conditionalLabelOutside;
    const content = getElementInnerSource(candidate.wrapper);
    const contentStart = candidate.wrapper.startSourceSpan.end.offset;
    const replacements = [
      {
        start: input.sourceSpan.start.offset - contentStart,
        end: input.sourceSpan.end.offset - contentStart,
        text: `${toggle}\n${indentation}    ${label}`
      },
      {
        start: originalLabel.sourceSpan.start.offset - contentStart,
        end: originalLabel.sourceSpan.end.offset - contentStart,
        text:
          condition === 'true'
            ? ''
            : `@if (!(${condition})) {\n${indentation}    ${originalLabel.sourceSpan.toString()}\n${indentation}  }`
      }
    ].sort((first, second) => second.start - first.start);
    const migratedContent = replacements.reduce(
      (current, replacement) => current.slice(0, replacement.start) + replacement.text + current.slice(replacement.end),
      content
    );
    return `${candidate.retainedWrapperStartTag ?? candidate.wrapper.startSourceSpan.toString()}${migratedContent}</div>`;
  }
  if (candidate.retainedWrapperStartTag) {
    if (candidate.retainedInput) {
      const content = getElementInnerSource(candidate.wrapper);
      const contentStart = candidate.wrapper.startSourceSpan.end.offset;
      const replacements = [
        ...(candidate.retainedContainer
          ? [
              {
                start: candidate.retainedContainer.startSourceSpan.start.offset - contentStart,
                end: candidate.retainedContainer.startSourceSpan.end.offset - contentStart,
                text: getRetainedStartTag(candidate.retainedContainer, LEGACY_CONTAINER_CLASSES)
              }
            ]
          : []),
        {
          start: candidate.retainedInput.sourceSpan.start.offset - contentStart,
          end: candidate.retainedInput.sourceSpan.end.offset - contentStart,
          text: toggle
        },
        ...(candidate.retainedLabel && label
          ? [
              {
                start: candidate.retainedLabel.sourceSpan.start.offset - contentStart,
                end: candidate.retainedLabel.sourceSpan.end.offset - contentStart,
                text: label
              }
            ]
          : [])
      ].sort((first, second) => second.start - first.start);
      const migratedContent = replacements.reduce(
        (current, replacement) =>
          current.slice(0, replacement.start) + replacement.text + current.slice(replacement.end),
        content
      );
      return `${candidate.retainedWrapperStartTag}${migratedContent}</div>`;
    }
    return `${candidate.retainedWrapperStartTag}\n${indentation}  ${toggle}${
      label ? `\n${indentation}  ${label}` : ''
    }\n${indentation}</div>`;
  }
  return label ? `${label}\n${indentation}${toggle}` : toggle;
}

function getCandidateTodos(candidate: ToggleCandidate): MigrationTodo[] {
  return [
    {
      code: 'toggle.review',
      message: 'This toggle was migrated automatically. Verify its labeling, interaction, and appearance.'
    },
    ...(candidate.successVariant
      ? [
          {
            code: 'toggle.success-variant',
            marker: 'human' as const,
            message: 'The legacy success variant was removed. Verify that the primary toggle color is acceptable.'
          }
        ]
      : []),
    ...(candidate.reviewNestedLabelPattern
      ? [
          {
            code: 'toggle.nested-label-pattern',
            marker: 'human' as const,
            message:
              'The nested label content was preserved automatically. Verify that the label and state are correct.'
          }
        ]
      : []),
    ...(candidate.removedIndeterminateState
      ? [
          {
            code: 'toggle.indeterminate-state',
            marker: 'human' as const,
            message: 'DfToggle has no indeterminate state. Verify that removing the legacy mixed state is acceptable.'
          }
        ]
      : [])
  ];
}

export function migrateToggleTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];
  let nextReferenceIndex = 1;

  for (const match of getLegacyToggleMatches(template)) {
    const candidate = getToggleCandidate(match);
    if (!candidate) {
      editTemplateTodos(
        match.element,
        [
          {
            code: 'toggle.unsupported-structure',
            marker: 'human',
            message:
              'Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md.'
          }
        ],
        edits
      );
      continue;
    }

    const [reference, newReferenceIndex] = getUnusedToggleReference(template, nextReferenceIndex);
    nextReferenceIndex = newReferenceIndex;
    editTemplateTodos(candidate.wrapper, getCandidateTodos(candidate), edits);
    edits.push(replaceElement(candidate.wrapper, renderCandidate(candidate, reference)));
    standaloneImports.push(TOGGLE_IMPORT);
    if (candidate.labelContent !== null) {
      standaloneImports.push(LABEL_IMPORT);
    }
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export function countLegacyToggleUsages(template: string): number {
  return getLegacyToggleMatches(template).length;
}
