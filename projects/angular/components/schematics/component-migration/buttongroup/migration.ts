import { TmplAstElement } from '@angular/compiler';
import { editStandaloneComponentImports } from '../shared/component-imports';
import { FlattenedControlFlowResult, flattenControlFlowChildren } from '../shared/control-flow';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findBoundAttribute,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getDescendantElements,
  getStaticClassTokens,
  hasAnyStaticClass,
  hasClassBinding,
  insertStartTagAttributes,
  removeTextAttribute,
  TemplateEdit,
  TemplateElementMatch
} from '../shared/template-edits';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { migrateRadioButtonGroup, RADIO_BUTTON_GROUP_IMPORT_MODULE } from './steps/radio-buttons';
import { migrateButtongroupStyle } from './steps/styles';
import { editButtongroupTemplateTodos } from './steps/template-todos';

const BUTTONGROUP_IMPORT_MODULE = '@design-factory/angular/buttongroup';
const BUTTON_GROUP_CLASSES = new Set(['btn-group', 'btn-group-vertical']);
const BUTTON_TOOLBAR_CLASSES = new Set(['btn-toolbar']);
const BUTTON_GROUP_SIZE_CLASSES = new Set(['btn-group-sm', 'btn-group-lg']);

interface MigratedButtonChild {
  element: TmplAstElement;
  appearance: 'solid' | 'outline';
  size: 'sm' | 'lg' | null;
  dropdownWrapper?: TmplAstElement;
}

interface ButtongroupCandidate {
  element: TmplAstElement;
  classes: string[];
  children: MigratedButtonChild[];
  dropdownMenus: TmplAstElement[];
  appearance: 'solid' | 'outline';
  size: 'sm' | 'lg' | null;
}

interface ButtongroupCandidateFailure {
  dynamicClass?: boolean;
  requiresButtonMigration?: boolean;
  requiresDropdownMigration?: boolean;
  mixedChildren?: boolean;
  unsupportedButtonInputs?: boolean;
  unsupportedStructure?: boolean;
  selectionPattern?: boolean;
}

type ButtongroupCandidateResult =
  { candidate: ButtongroupCandidate; failure?: never } | { candidate?: never; failure: ButtongroupCandidateFailure };

function hasButtonGroupClass(element: TmplAstElement): boolean {
  return hasAnyStaticClass(element, BUTTON_GROUP_CLASSES);
}

function hasButtonToolbarClass(element: TmplAstElement): boolean {
  return hasAnyStaticClass(element, BUTTON_TOOLBAR_CLASSES);
}

function hasButtonGroupClassBinding(element: TmplAstElement): boolean {
  return hasClassBinding(element, BUTTON_GROUP_CLASSES);
}

function hasButtonToolbarClassBinding(element: TmplAstElement): boolean {
  return hasClassBinding(element, BUTTON_TOOLBAR_CLASSES);
}

function hasButtonGroupDynamicClassBinding(element: TmplAstElement): boolean {
  return hasClassBinding(element, new Set([...BUTTON_GROUP_CLASSES, ...BUTTON_GROUP_SIZE_CLASSES]));
}

function hasButtonGroupMatch(element: TmplAstElement): boolean {
  return hasButtonGroupClass(element) || hasButtonGroupClassBinding(element);
}

function hasButtonToolbarMatch(element: TmplAstElement): boolean {
  return hasButtonToolbarClass(element) || hasButtonToolbarClassBinding(element);
}

function hasButtonCheckClass(element: TmplAstElement): boolean {
  return getStaticClassTokens(element).includes('btn-check');
}

function hasNewButtonDirective(element: TmplAstElement): boolean {
  return element.attributes.some((attribute) => attribute.name === 'dfButton' || attribute.name === 'dfIconButton');
}

function hasDropdownToggleDirective(element: TmplAstElement): boolean {
  return !!findBoundAttribute(element, 'dfDropdownToggle') || !!findTextAttribute(element, 'dfDropdownToggle');
}

function isMigratedButtonElement(element: TmplAstElement): boolean {
  return (
    (element.name === 'button' || element.name === 'a') &&
    (hasNewButtonDirective(element) || hasDropdownToggleDirective(element))
  );
}

function hasLegacyDropdownMarker(element: TmplAstElement): boolean {
  const legacyDropdownAttributes = new Set([
    'ngbDropdown',
    'ngbDropdownToggle',
    'dropdownToggle',
    'ngbDropdownMenu',
    'ngbDropdownItem'
  ]);
  return (
    element.attributes.some((attribute) => legacyDropdownAttributes.has(attribute.name)) ||
    element.inputs.some((input) => legacyDropdownAttributes.has(input.name)) ||
    getStaticClassTokens(element).some((className) =>
      ['dropdown-toggle', 'dropdown-toggle-split', 'dropdown-menu', 'dropdown-item'].includes(className)
    )
  );
}

function hasLegacyButtonClass(element: TmplAstElement): boolean {
  return getStaticClassTokens(element).includes('btn');
}

function getDirectElementChildren(element: TmplAstElement): FlattenedControlFlowResult {
  return flattenControlFlowChildren(element.children);
}

function getTextAttributeValue(element: TmplAstElement, name: string): string | null {
  return findTextAttribute(element, name)?.value ?? null;
}

function hasBoundAttribute(element: TmplAstElement, name: string): boolean {
  return !!findBoundAttribute(element, name);
}

function hasUnsupportedButtonGroupInput(element: TmplAstElement): boolean {
  const variant = getTextAttributeValue(element, 'variant');
  const appearance = getTextAttributeValue(element, 'appearance');
  const size = getTextAttributeValue(element, 'size');

  return (
    hasBoundAttribute(element, 'variant') ||
    hasBoundAttribute(element, 'appearance') ||
    hasBoundAttribute(element, 'size') ||
    hasBoundAttribute(element, 'transparent') ||
    hasBoundAttribute(element, 'mirror') ||
    !!findTextAttribute(element, 'transparent') ||
    !!findTextAttribute(element, 'mirror') ||
    (!!variant && variant !== 'primary') ||
    (!!appearance && appearance !== 'solid' && appearance !== 'outline') ||
    (!!size && size !== 'sm' && size !== 'lg')
  );
}

function getButtonAppearance(element: TmplAstElement): 'solid' | 'outline' | null {
  const appearance = getTextAttributeValue(element, 'appearance');
  if (!appearance) {
    return 'solid';
  }
  return appearance === 'solid' || appearance === 'outline' ? appearance : null;
}

function getButtonSize(element: TmplAstElement): 'sm' | 'lg' | null {
  const size = getTextAttributeValue(element, 'size');
  return size === 'sm' || size === 'lg' ? size : null;
}

function getMigratedButtonChild(element: TmplAstElement): MigratedButtonChild | null {
  if (!isMigratedButtonElement(element)) {
    return null;
  }

  const appearance = getButtonAppearance(element);
  if (!appearance || hasUnsupportedButtonGroupInput(element)) {
    return null;
  }

  return { element, appearance, size: getButtonSize(element) };
}

function hasOnlyDropdownWrapperClasses(element: TmplAstElement): boolean {
  const classes = getStaticClassTokens(element);
  return (
    classes.some((className) => BUTTON_GROUP_CLASSES.has(className)) &&
    classes.every((className) => BUTTON_GROUP_CLASSES.has(className) || BUTTON_GROUP_SIZE_CLASSES.has(className))
  );
}

function hasOnlyTrivialDropdownWrapperMetadata(element: TmplAstElement): boolean {
  return (
    element.attributes.every((attribute) => attribute.name === 'class') &&
    element.inputs.length === 0 &&
    element.outputs.length === 0 &&
    element.references.length === 0 &&
    !element.i18n
  );
}

function getMigratedDropdownWrapperChild(
  element: TmplAstElement
): { child: MigratedButtonChild; menu: TmplAstElement } | null {
  if (
    element.name !== 'div' ||
    !hasOnlyDropdownWrapperClasses(element) ||
    !hasOnlyTrivialDropdownWrapperMetadata(element)
  ) {
    return null;
  }

  const { elements: childMatches, unsupported } = getDirectElementChildren(element);
  if (unsupported || childMatches.some((child) => !child.canRelocateDropdown)) {
    return null;
  }

  const elements = childMatches.map((child) => child.element);

  const toggleElements = elements.filter((child) => child.name === 'button' && hasDropdownToggleDirective(child));
  const menuElements = elements.filter((child) => child.name === 'df-dropdown');
  if (toggleElements.length !== 1 || menuElements.length !== 1 || elements.length !== 2) {
    return null;
  }

  const child = getMigratedButtonChild(toggleElements[0]);
  return child ? { child: { ...child, dropdownWrapper: element }, menu: menuElements[0] } : null;
}

function getGroupSize(classes: string[], children: MigratedButtonChild[]): 'sm' | 'lg' | null {
  const hasSmall = classes.includes('btn-group-sm');
  const hasLarge = classes.includes('btn-group-lg');
  if (hasSmall !== hasLarge) {
    return hasSmall ? 'sm' : 'lg';
  }

  const childSizes = children.map((child) => child.size).filter((size): size is 'sm' | 'lg' => !!size);
  if (childSizes.length === 0) {
    return null;
  }

  const [firstSize] = childSizes;
  return childSizes.every((size) => size === firstSize) ? firstSize : null;
}

function hasUnsupportedChildSize(classes: string[], children: MigratedButtonChild[]): boolean {
  const groupSize = getGroupSize(classes, children);
  return children.some((child) => child.size && child.size !== groupSize);
}

function getGroupAppearance(children: MigratedButtonChild[]): 'solid' | 'outline' {
  return children.some((child) => child.appearance === 'solid') ? 'solid' : 'outline';
}

function getButtongroupCandidate(element: TmplAstElement): ButtongroupCandidateResult {
  const classAttribute = findTextAttribute(element, 'class');
  const classes = getStaticClassTokens(element);

  if (hasButtonGroupDynamicClassBinding(element)) {
    return { failure: { dynamicClass: true } };
  }

  if (!classAttribute || element.name !== 'div' || !classes.some((className) => BUTTON_GROUP_CLASSES.has(className))) {
    return { failure: { unsupportedStructure: true } };
  }

  if (hasSelectionPattern(element)) {
    return { failure: { selectionPattern: true } };
  }

  const { elements: childMatches, unsupported } = getDirectElementChildren(element);
  if (unsupported || childMatches.length === 0) {
    return { failure: { mixedChildren: true } };
  }

  const children: Array<MigratedButtonChild | null> = [];
  const dropdownMenus: TmplAstElement[] = [];
  let hasUnsupportedButtonInputs = false;
  let hasUnrecognizedChildren = false;
  for (const { element: childElement, canRelocateDropdown } of childMatches) {
    if (childElement.name === 'df-dropdown') {
      if (!canRelocateDropdown) {
        return { failure: { unsupportedStructure: true } };
      }
      dropdownMenus.push(childElement);
      continue;
    }

    const buttonChild = getMigratedButtonChild(childElement);
    if (buttonChild) {
      children.push(buttonChild);
      continue;
    }

    if (isMigratedButtonElement(childElement)) {
      hasUnsupportedButtonInputs = true;
      children.push(null);
      continue;
    }

    const dropdownWrapper = getMigratedDropdownWrapperChild(childElement);
    if (dropdownWrapper) {
      if (!canRelocateDropdown) {
        return { failure: { unsupportedStructure: true } };
      }
      children.push(dropdownWrapper.child);
      dropdownMenus.push(dropdownWrapper.menu);
      continue;
    }

    hasUnrecognizedChildren = true;
    children.push(null);
  }

  if (children.length === 0) {
    return { failure: { mixedChildren: true } };
  }

  if (children.some((child) => child === null)) {
    const failure = getUnmigratedChildrenFailure(element);
    if (hasUnsupportedButtonInputs) {
      failure.unsupportedButtonInputs = true;
    }
    if (!hasUnrecognizedChildren) {
      delete failure.mixedChildren;
    }
    return {
      failure
    };
  }

  const migratedChildren = children as MigratedButtonChild[];
  const appearance = getGroupAppearance(migratedChildren);

  if (hasUnsupportedChildSize(classes, migratedChildren)) {
    return { failure: { unsupportedStructure: true } };
  }

  return {
    candidate: {
      element,
      classes,
      children: migratedChildren,
      dropdownMenus,
      appearance,
      size: getGroupSize(classes, migratedChildren)
    }
  };
}

function getLineIndent(content: string, offset: number): string {
  const lineStart = content.lastIndexOf('\n', offset) + 1;
  return content.slice(lineStart, offset).match(/^\s*/)?.[0] ?? '';
}

function reindentSource(source: string, fromIndent: string, toIndent: string): string {
  return source
    .split('\n')
    .map((line) => (line.startsWith(fromIndent) ? `${toIndent}${line.slice(fromIndent.length)}` : line))
    .join('\n');
}

function removeTextAttributeIfPresent(element: TmplAstElement, name: string, edits: TemplateEdit[]) {
  const attribute = findTextAttribute(element, name);
  if (attribute) {
    edits.push(removeTextAttribute(attribute));
  }
}

function removeRedundantGroupRole(element: TmplAstElement, edits: TemplateEdit[]) {
  const role = findTextAttribute(element, 'role');
  if (role?.value === 'group') {
    edits.push(removeTextAttribute(role));
  }
}

function removeStartTag(element: TmplAstElement, edits: TemplateEdit[]) {
  edits.push({
    start: element.startSourceSpan.start.offset,
    end: element.startSourceSpan.end.offset,
    text: ''
  });
}

function removeEndTag(element: TmplAstElement, edits: TemplateEdit[]) {
  if (!element.endSourceSpan) {
    return;
  }

  edits.push({
    start: element.endSourceSpan.start.offset,
    end: element.endSourceSpan.end.offset,
    text: ''
  });
}

function editMigratedChild(child: MigratedButtonChild, candidate: ButtongroupCandidate, edits: TemplateEdit[]) {
  if (child.appearance === candidate.appearance) {
    removeTextAttributeIfPresent(child.element, 'appearance', edits);
  }
  if (child.size && child.size === candidate.size) {
    removeTextAttributeIfPresent(child.element, 'size', edits);
  }
  if (child.dropdownWrapper) {
    removeStartTag(child.dropdownWrapper, edits);
    removeEndTag(child.dropdownWrapper, edits);
  }
}

function editGroup(candidate: ButtongroupCandidate, edits: TemplateEdit[]): StandaloneImportRequirement[] {
  const { element, classes, children, dropdownMenus, appearance, size } = candidate;
  const attributes: string[] = [];

  editStartTagName(element, 'df-button-group', edits);
  editEndTagName(element, 'df-button-group', edits);
  editStaticClassTokens(element, new Set(['btn-group', 'btn-group-vertical', 'btn-group-sm', 'btn-group-lg']), edits);
  removeRedundantGroupRole(element, edits);

  if (classes.includes('btn-group-vertical')) {
    attributes.push('orientation="vertical"');
  }
  if (size) {
    attributes.push(`size="${size}"`);
  }
  if (appearance === 'solid') {
    attributes.push('appearance="solid"');
  }
  insertStartTagAttributes(element, attributes, edits);

  for (const child of children) {
    editMigratedChild(child, candidate, edits);
  }

  if (dropdownMenus.length > 0 && element.endSourceSpan) {
    const content = element.sourceSpan.start.file.content;
    const groupIndent = getLineIndent(content, element.endSourceSpan.start.offset);
    const dropdownMenuSources = dropdownMenus.map((menu) =>
      reindentSource(menu.sourceSpan.toString(), getLineIndent(content, menu.sourceSpan.start.offset), groupIndent)
    );
    for (const menu of dropdownMenus) {
      edits.push({ start: menu.sourceSpan.start.offset, end: menu.sourceSpan.end.offset, text: '' });
    }
    edits.push({
      start: element.endSourceSpan.end.offset,
      end: element.endSourceSpan.end.offset,
      text: `\n${dropdownMenuSources.join('\n')}`
    });
  }

  return [{ moduleName: BUTTONGROUP_IMPORT_MODULE, symbolName: 'DfButtonGroup' }];
}

function hasLegacyButtonDescendant(element: TmplAstElement): boolean {
  return getDescendantElements(element).some(
    (descendant) =>
      hasLegacyButtonClass(descendant) && !hasNewButtonDirective(descendant) && !hasLegacyDropdownMarker(descendant)
  );
}

function hasLegacyDropdownInGroup(element: TmplAstElement): boolean {
  return [element, ...getDescendantElements(element)].some(hasLegacyDropdownMarker);
}

function getUnmigratedChildrenFailure(element: TmplAstElement): ButtongroupCandidateFailure {
  const failure: ButtongroupCandidateFailure = {
    requiresButtonMigration: hasLegacyButtonDescendant(element),
    requiresDropdownMigration: hasLegacyDropdownInGroup(element)
  };

  return failure.requiresButtonMigration || failure.requiresDropdownMigration ? failure : { mixedChildren: true };
}

function hasSelectionPattern(element: TmplAstElement): boolean {
  return getDescendantElements(element).some(hasButtonCheckClass);
}

function getButtongroupElementMatches(template: string): TemplateElementMatch[] {
  return findTemplateElementsWithAncestors(
    template,
    (element) => hasButtonGroupMatch(element) || hasButtonToolbarMatch(element)
  );
}

function getButtongroupElements(template: string): TmplAstElement[] {
  return getButtongroupElementMatches(template).map((match) => match.element);
}

function migrateButtongroupTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  for (const { element, ancestors } of getButtongroupElementMatches(template)) {
    if (ancestors.some(hasButtonGroupMatch) || ancestors.some(hasButtonToolbarMatch)) {
      continue;
    }

    if (hasButtonToolbarMatch(element)) {
      editButtongroupTemplateTodos(element, edits, { toolbar: true });
      continue;
    }

    if (hasButtonGroupMatch(element) && hasSelectionPattern(element)) {
      const radioResult = migrateRadioButtonGroup(element);
      if (radioResult) {
        if (radioResult.migrated) {
          edits.push(...radioResult.migrated.edits);
          standaloneImports.push(...radioResult.migrated.standaloneImports);
          editButtongroupTemplateTodos(element, edits, {
            migrated: true,
            radioNoFormBinding: radioResult.migrated.noFormBinding
          });
          for (const missingLabelAnchor of radioResult.migrated.missingLabelAnchors) {
            editButtongroupTemplateTodos(missingLabelAnchor, edits, { radioMissingLabel: true });
          }
        } else if (radioResult.failure === 'mixedFormBinding') {
          editButtongroupTemplateTodos(element, edits, { radioMixedFormBinding: true });
        } else {
          editButtongroupTemplateTodos(element, edits, { radioDynamicName: true });
        }
        continue;
      }
    }

    const result = getButtongroupCandidate(element);
    if (!result.candidate) {
      editButtongroupTemplateTodos(element, edits, result.failure);
      continue;
    }

    standaloneImports.push(...editGroup(result.candidate, edits));
    editButtongroupTemplateTodos(element, edits, { migrated: true });
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

function migrateButtongroupSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  return editStandaloneComponentImports(context, [BUTTONGROUP_IMPORT_MODULE, RADIO_BUTTON_GROUP_IMPORT_MODULE], {
    code: 'buttongroup.indirect-component-imports',
    message: 'Component imports use an indirect value. Add DfButtonGroup after verifying its shape.'
  });
}

export const buttongroupMigration: ComponentMigrationDefinition = {
  id: 'buttongroup',
  countLegacyTemplateUsages: (template) => getButtongroupElements(template).length,
  migrateTemplate: migrateButtongroupTemplate,
  migrateSourceFile: migrateButtongroupSourceFile,
  migrateStyle: migrateButtongroupStyle
};
