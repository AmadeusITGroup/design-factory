import { BindingType, TmplAstElement, TmplAstNode, TmplAstText, TmplAstTextAttribute } from '@angular/compiler';
import { editStandaloneComponentImports } from '../shared/component-imports';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  findBoundAttribute,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getStartTagInsertOffset,
  getStaticClassTokens,
  hasDynamicClassBinding,
  removeTextAttribute,
  TemplateEdit,
  TemplateElementMatch
} from '../shared/template-edits';
import { editTemplateTodos, MigrationTodo } from '../shared/todo-comments';
import {
  ComponentMigrationDefinition,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { migrateSeparatorStyle } from './steps/styles';

const SEPARATOR_IMPORT_MODULE = '@design-factory/angular/separator';
const SEPARATOR_IMPORT: StandaloneImportRequirement = {
  moduleName: SEPARATOR_IMPORT_MODULE,
  symbolName: 'DfSeparator'
};
const LEGACY_VERTICAL_CLASS = 'vertical-separator';
const LEGACY_DROPDOWN_CLASS = 'dropdown-divider';
const RESPONSIVE_BREAKPOINT = '(?:sm|md|lg|xl|xxl)';
const SPACING_CLASS = new RegExp(`^[mp](?:[trblxyse])?(?:-${RESPONSIVE_BREAKPOINT})?-(?:n?\\d+|auto)$`);
const SAFE_CLASS_PATTERNS = [
  SPACING_CLASS,
  /^d(?:-(?:sm|md|lg|xl|xxl))?-(?:none|inline|inline-block|block|grid|inline-grid|flex|inline-flex)$/,
  /^(?:w|h)-(?:25|50|75|100|auto)$/,
  /^(?:min|max)-(?:w|h)-/,
  /^flex-/,
  /^align-/,
  /^justify-content-/,
  /^order-/,
  /^overflow-/,
  /^position-/,
  /^rounded(?:-.+)?$/,
  /^bg-/,
  /^opacity-/,
  /^visually-hidden$/
];

interface SeparatorCandidate extends TemplateElementMatch {
  orientation: 'horizontal' | 'vertical';
  dynamicOrientation: boolean;
}

function hasAttributeOrInput(element: TmplAstElement, name: string): boolean {
  return !!findTextAttribute(element, name) || !!findBoundAttribute(element, name);
}

function hasStaticSeparatorRole(element: TmplAstElement): boolean {
  return findTextAttribute(element, 'role')?.value === 'separator';
}

function hasStaticVerticalOrientation(element: TmplAstElement): boolean {
  return findTextAttribute(element, 'aria-orientation')?.value === 'vertical';
}

function hasDynamicOrientation(element: TmplAstElement): boolean {
  const source = element.startSourceSpan.toString();
  return (
    !!findBoundAttribute(element, 'aria-orientation') ||
    !!findBoundAttribute(element, 'orientation') ||
    element.inputs.some((input) => input.type === BindingType.Class && input.name === LEGACY_VERTICAL_CLASS) ||
    (hasDynamicClassBinding(element) && source.includes(LEGACY_VERTICAL_CLASS))
  );
}

function isLegacySeparator(element: TmplAstElement): boolean {
  if (element.name === 'df-separator') {
    return false;
  }

  return (
    element.name === 'hr' ||
    getStaticClassTokens(element).includes(LEGACY_VERTICAL_CLASS) ||
    hasStaticSeparatorRole(element)
  );
}

function getSeparatorCandidates(template: string): SeparatorCandidate[] {
  return findTemplateElementsWithAncestors(template, isLegacySeparator).map((candidate) => ({
    ...candidate,
    orientation:
      getStaticClassTokens(candidate.element).includes(LEGACY_VERTICAL_CLASS) ||
      hasStaticVerticalOrientation(candidate.element)
        ? 'vertical'
        : 'horizontal',
    dynamicOrientation: hasDynamicOrientation(candidate.element)
  }));
}

function isWhitespaceNode(node: TmplAstNode): boolean {
  return node instanceof TmplAstText && node.value.trim() === '';
}

function isEmptySeparator(element: TmplAstElement): boolean {
  return element.name === 'hr' || element.children.every(isWhitespaceNode);
}

function isDropdownMenu(element: TmplAstElement): boolean {
  return element.name === 'df-dropdown' || hasAttributeOrInput(element, 'ngbDropdownMenu');
}

function isDropdownSeparator(candidate: SeparatorCandidate, classes: string[]): boolean {
  return classes.includes(LEGACY_DROPDOWN_CLASS) || candidate.ancestors.some(isDropdownMenu);
}

function hasStyleCustomization(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'style') ||
    element.inputs.some((input) => input.name === 'style' || input.type === BindingType.Style)
  );
}

function isSafeClass(className: string): boolean {
  return SAFE_CLASS_PATTERNS.some((pattern) => pattern.test(className));
}

function hasCustomStyling(element: TmplAstElement, classes: string[]): boolean {
  const remainingClasses = classes.filter(
    (className) => className !== LEGACY_VERTICAL_CLASS && className !== LEGACY_DROPDOWN_CLASS
  );
  return (
    hasStyleCustomization(element) ||
    hasDynamicClassBinding(element) ||
    remainingClasses.some((className) => !isSafeClass(className))
  );
}

function hasBaseMarginClass(classes: string[], side: 'top' | 'bottom'): boolean {
  const sideToken = side === 'top' ? 't' : 'b';
  return classes.some((className) => {
    if (/^m-(?:n?\d+|auto)$/.test(className) || /^my-(?:n?\d+|auto)$/.test(className)) {
      return true;
    }
    return new RegExp(`^m${sideToken}-(?:n?\\d+|auto)$`).test(className);
  });
}

function addLegacyHorizontalSpacing(classes: string[]) {
  const hasTopMargin = hasBaseMarginClass(classes, 'top');
  const hasBottomMargin = hasBaseMarginClass(classes, 'bottom');

  if (!hasTopMargin && !hasBottomMargin) {
    classes.push('my-6');
  } else if (hasTopMargin && !hasBottomMargin) {
    classes.push('mb-6');
  } else if (!hasTopMargin && hasBottomMargin) {
    classes.push('mt-6');
  }
}

function editStaticClasses(
  candidate: SeparatorCandidate,
  classes: string[],
  dropdownSeparator: boolean,
  edits: TemplateEdit[]
): string | null {
  const element = candidate.element;
  const classAttribute = findTextAttribute(element, 'class');
  const remainingClasses = classes.filter(
    (className) => className !== LEGACY_VERTICAL_CLASS && className !== LEGACY_DROPDOWN_CLASS
  );

  if (
    element.name === 'hr' &&
    candidate.orientation === 'horizontal' &&
    !dropdownSeparator &&
    !hasDynamicClassBinding(element) &&
    !hasStyleCustomization(element)
  ) {
    addLegacyHorizontalSpacing(remainingClasses);
  }

  if (remainingClasses.length === 0 && classAttribute) {
    edits.push(removeTextAttribute(classAttribute));
  } else if (classAttribute?.valueSpan) {
    edits.push({
      start: classAttribute.valueSpan.start.offset,
      end: classAttribute.valueSpan.end.offset,
      text: remainingClasses.join(' ')
    });
  } else if (!classAttribute && remainingClasses.length > 0) {
    return `class="${remainingClasses.join(' ')}"`;
  }

  return null;
}

function editTagName(element: TmplAstElement, addedAttributes: string[], edits: TemplateEdit[]) {
  const hasSeparateEndTag =
    !!element.endSourceSpan && element.endSourceSpan.start.offset !== element.startSourceSpan.start.offset;
  edits.push({
    start: element.startSourceSpan.start.offset + 1,
    end: element.startSourceSpan.start.offset + 1 + element.name.length,
    text: 'df-separator'
  });

  if (hasSeparateEndTag) {
    edits.push({
      start: element.startSourceSpan.end.offset,
      end: element.sourceSpan.end.offset,
      text: ''
    });
  }

  const content = element.startSourceSpan.start.file.content;
  const insertOffset = getStartTagInsertOffset(element);
  const alreadySelfClosing = content[element.startSourceSpan.end.offset - 2] === '/';
  const needsSelfClosing = !alreadySelfClosing;
  if (addedAttributes.length === 0 && !needsSelfClosing) {
    return;
  }

  const hasLeadingWhitespace = /\s/.test(content[insertOffset - 1] ?? '');
  const suffix = alreadySelfClosing ? ' ' : needsSelfClosing ? ' /' : '';
  const attributes = addedAttributes.join(' ');
  edits.push({
    start: insertOffset,
    end: insertOffset,
    text: attributes ? `${hasLeadingWhitespace ? '' : ' '}${attributes}${suffix}` : suffix
  });
}

function removeRedundantSemanticAttribute(attribute: TmplAstTextAttribute | undefined, edits: TemplateEdit[]) {
  if (attribute) {
    edits.push(removeTextAttribute(attribute));
  }
}

function editSemanticAttributes(candidate: SeparatorCandidate, edits: TemplateEdit[]): string | null {
  const element = candidate.element;
  const role = findTextAttribute(element, 'role');
  const ariaOrientation = findTextAttribute(element, 'aria-orientation');

  if (role?.value === 'separator') {
    removeRedundantSemanticAttribute(role, edits);
  }
  if (ariaOrientation?.value === candidate.orientation) {
    removeRedundantSemanticAttribute(ariaOrientation, edits);
  }

  if (candidate.orientation === 'vertical' && !hasAttributeOrInput(element, 'orientation')) {
    return 'orientation="vertical"';
  }

  return null;
}

function getSkippedTodo(candidate: SeparatorCandidate, classes: string[]): MigrationTodo | null {
  if (candidate.dynamicOrientation) {
    return {
      code: 'separator.dynamic-orientation',
      marker: 'human',
      message: 'Separator orientation is dynamic. Convert it to the DfSeparator orientation input after review.'
    };
  }

  if (!isEmptySeparator(candidate.element)) {
    return {
      code: 'separator.non-empty',
      marker: 'human',
      message: 'Semantic separator contains content. Decide whether it is a textual delimiter or a visual DfSeparator.'
    };
  }

  if (candidate.element.name === 'hr' && classes.includes('border-0')) {
    return {
      code: 'separator.non-visual-hr',
      marker: 'human',
      message:
        'Borderless horizontal rule may be spacing-only. Replace it with layout spacing or a separator after review.'
    };
  }

  const ariaOrientation = findTextAttribute(candidate.element, 'aria-orientation');
  if (ariaOrientation && ariaOrientation.value !== candidate.orientation) {
    return {
      code: 'separator.dynamic-orientation',
      marker: 'human',
      message: 'Separator orientation attributes conflict. Choose the intended DfSeparator orientation after review.'
    };
  }

  return null;
}

function editSeparatorCandidate(
  candidate: SeparatorCandidate,
  edits: TemplateEdit[]
): StandaloneImportRequirement | null {
  const classes = getStaticClassTokens(candidate.element);
  const skippedTodo = getSkippedTodo(candidate, classes);
  if (skippedTodo) {
    editTemplateTodos(candidate.element, [skippedTodo], edits);
    return null;
  }

  const todos: MigrationTodo[] = [
    {
      code: 'separator.review',
      message: 'This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height.'
    }
  ];
  if (hasCustomStyling(candidate.element, classes)) {
    todos.push({
      code: 'separator.custom-styles',
      marker: 'human',
      message: 'Custom separator styling was preserved. Retarget legacy hr or vertical-separator CSS as needed.'
    });
  }

  editTemplateTodos(candidate.element, todos, edits);
  const addedAttributes = [
    editStaticClasses(candidate, classes, isDropdownSeparator(candidate, classes), edits),
    editSemanticAttributes(candidate, edits)
  ].filter((attribute): attribute is string => !!attribute);
  editTagName(candidate.element, addedAttributes, edits);
  return SEPARATOR_IMPORT;
}

function migrateSeparatorTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  for (const candidate of getSeparatorCandidates(template)) {
    const standaloneImport = editSeparatorCandidate(candidate, edits);
    if (standaloneImport) {
      standaloneImports.push(standaloneImport);
    }
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export const separatorMigration: ComponentMigrationDefinition = {
  id: 'separator',
  countLegacyTemplateUsages: (template) => getSeparatorCandidates(template).length,
  migrateTemplate: migrateSeparatorTemplate,
  migrateStyle: migrateSeparatorStyle,
  migrateSourceFile: (context) =>
    editStandaloneComponentImports(context, SEPARATOR_IMPORT_MODULE, {
      code: 'separator.indirect-component-imports',
      message: 'Component imports use an indirect value. Add DfSeparator after verifying that imports value.'
    })
};
