import { TmplAstElement } from '@angular/compiler';
import {
  ComponentMigrationDefinition,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { editStandaloneComponentImports } from '../shared/component-imports';
import {
  findTemplateElementsWithAncestors,
  getStaticOrInterpolatedClassTokens,
  findStaticOrInterpolatedClassAttribute,
  hasAnyStaticClass,
  hasAttributeOrInput,
  TemplateEdit,
  TemplateElementMatch
} from '../shared/template-edits';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  editStaticClasses,
  hasIconOnlyAccessibleName,
  hasIconOnlyButtonClasses,
  hasProjectedIconOnlyContent,
  hasSafeProjectedIconOnlyContent,
  hasSupportedStaticButtonClasses
} from './steps/static-classes';
import { BUTTON_DYNAMIC_VISUAL_CLASSES } from '../shared/button-visual-classes';
import {
  editButtonReviewTodo,
  editButtonTemplateTodos,
  editUnsupportedStaticButtonClassesTodo
} from './steps/template-todos';
import { migrateButtonStyle } from './steps/styles';
import { ButtonCandidate } from './types';

const NEW_BUTTON_DIRECTIVES = new Set(['dfButton', 'dfIconButton']);
const BUTTON_IMPORT_MODULE = '@design-factory/angular/button';
const TRIGGER_CLICK_ATTRIBUTES = new Set(['dfTriggerClick']);
const DROPDOWN_BUTTON_ATTRIBUTES = new Set(['ngbDropdownItem', 'ngbDropdownToggle', 'dropdownToggle']);
const DROPDOWN_BUTTON_CLASSES = new Set([
  'df-standalone-dropdown-toggle',
  'dropdown-item',
  'dropdown-toggle',
  'dropdown-toggle-split'
]);
const IGNORED_BUTTON_CLASSES = new Set(['btn-check']);
const CARD_BUTTON_ATTRIBUTES = new Set(['dfManageCardSelectable']);
const LINK_BUTTON_CLASSES = new Set(['btn-link']);
const LEGACY_ICON_ONLY_LINK_CLASSES = new Set(['df-link-icononly']);
const CARD_BUTTON_CLASSES = new Set(['card']);

function isMigratableButtonHost(element: TmplAstElement): boolean {
  return element.name === 'button' || element.name === 'a';
}

function isButtonHost(element: TmplAstElement): boolean {
  const classes = getStaticOrInterpolatedClassTokens(element);
  return (
    isMigratableButtonHost(element) || classes.includes('btn') || hasAttributeOrInput(element, TRIGGER_CLICK_ATTRIBUTES)
  );
}

function hasNewButtonDirective(element: TmplAstElement): boolean {
  return element.attributes.some((attribute) => NEW_BUTTON_DIRECTIVES.has(attribute.name));
}

function hasDropdownButtonPattern({ element }: TemplateElementMatch): boolean {
  return (
    hasAttributeOrInput(element, DROPDOWN_BUTTON_ATTRIBUTES) || hasAnyStaticClass(element, DROPDOWN_BUTTON_CLASSES)
  );
}

function hasCardButtonPattern({ element }: TemplateElementMatch): boolean {
  return hasAttributeOrInput(element, CARD_BUTTON_ATTRIBUTES) || hasAnyStaticClass(element, CARD_BUTTON_CLASSES);
}

function hasLinkButtonPattern({ element }: TemplateElementMatch): boolean {
  return hasAnyStaticClass(element, LINK_BUTTON_CLASSES);
}

function hasLegacyIconOnlyLinkPattern({ element }: TemplateElementMatch): boolean {
  return element.name === 'a' && hasAnyStaticClass(element, LEGACY_ICON_ONLY_LINK_CLASSES);
}

function hasNonNativeIconOnlyPattern({ element }: TemplateElementMatch): boolean {
  const classes = getStaticOrInterpolatedClassTokens(element);
  return element.name === 'span' && classes.includes('btn') && classes.includes('df-btn-icononly');
}

function hasRemainingProjectedIconOnlyPattern({ element }: TemplateElementMatch): boolean {
  const classes = getStaticOrInterpolatedClassTokens(element);
  return (
    isMigratableButtonHost(element) &&
    hasIconOnlyButtonClasses(classes) &&
    hasProjectedIconOnlyContent(element) &&
    !hasSafeProjectedIconOnlyContent(element)
  );
}

function hasTriggerClickPattern({ element }: TemplateElementMatch): boolean {
  return hasAttributeOrInput(element, TRIGGER_CLICK_ATTRIBUTES);
}

function hasNonNativeButtonPattern({ element }: TemplateElementMatch): boolean {
  const classes = getStaticOrInterpolatedClassTokens(element);
  return !isMigratableButtonHost(element) && classes.includes('btn');
}

function hasIgnoredButtonClass(element: TmplAstElement): boolean {
  return hasAnyStaticClass(element, IGNORED_BUTTON_CLASSES);
}

function hasDynamicLegacyButtonClassBinding(element: TmplAstElement): boolean {
  return element.inputs.some((input) => BUTTON_DYNAMIC_VISUAL_CLASSES.has(input.name));
}

function hasUnsupportedStaticButtonVisualClass(classes: string[]): boolean {
  return classes.some(
    (className) =>
      (className.startsWith('btn-') || className.startsWith('df-btn-')) && !BUTTON_DYNAMIC_VISUAL_CLASSES.has(className)
  );
}

function hasSkippedLegacyButtonPattern({ element, ancestors }: TemplateElementMatch): boolean {
  return (
    hasDropdownButtonPattern({ element, ancestors }) ||
    hasLinkButtonPattern({ element, ancestors }) ||
    hasCardButtonPattern({ element, ancestors }) ||
    hasNonNativeIconOnlyPattern({ element, ancestors }) ||
    hasTriggerClickPattern({ element, ancestors }) ||
    hasNonNativeButtonPattern({ element, ancestors }) ||
    hasIgnoredButtonClass(element)
  );
}

function isIgnoredButtonElement(buttonElement: TemplateElementMatch): boolean {
  return hasNewButtonDirective(buttonElement.element) || hasSkippedLegacyButtonPattern(buttonElement);
}

function getButtonElements(template: string): TemplateElementMatch[] {
  return findTemplateElementsWithAncestors(template, isButtonHost);
}

function getButtonCandidates(template: string): ButtonCandidate[] {
  return getButtonElements(template).flatMap((buttonElement) => {
    const { element } = buttonElement;
    const staticClassAttribute = findStaticOrInterpolatedClassAttribute(element);
    const classes = getStaticOrInterpolatedClassTokens(element);
    const hasLegacyIconOnlyLink = hasLegacyIconOnlyLinkPattern(buttonElement);

    if (
      !staticClassAttribute ||
      (!classes.includes('btn') && !hasLegacyIconOnlyLink) ||
      !isMigratableButtonHost(element) ||
      isIgnoredButtonElement(buttonElement)
    ) {
      return [];
    }

    return [{ element, classes, staticClassAttribute }];
  });
}

function getLegacyButtonUsageElements(template: string): TemplateElementMatch[] {
  return getButtonElements(template).filter((buttonElement) => {
    const element = buttonElement.element;
    const classes = getStaticOrInterpolatedClassTokens(element);
    return !hasNewButtonDirective(element) && (classes.includes('btn') || hasLegacyIconOnlyLinkPattern(buttonElement));
  });
}

function migrateButtonTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  for (const buttonElement of getButtonElements(template)) {
    const classes = getStaticOrInterpolatedClassTokens(buttonElement.element);
    const hasStaticButtonClass = classes.includes('btn');
    const dynamicLegacyButtonClass = hasDynamicLegacyButtonClassBinding(buttonElement.element);
    const dropdownPattern = hasDropdownButtonPattern(buttonElement);
    const linkPattern = hasLinkButtonPattern(buttonElement);
    const cardPattern = hasCardButtonPattern(buttonElement);
    const projectedIconOnlyContent = hasRemainingProjectedIconOnlyPattern(buttonElement);
    const nonNativeIconOnlyPattern = hasNonNativeIconOnlyPattern(buttonElement);
    const triggerClickPattern = hasTriggerClickPattern(buttonElement);
    const nonNativeButtonPattern = hasNonNativeButtonPattern(buttonElement);
    const unsupportedStaticClasses =
      hasStaticButtonClass &&
      isMigratableButtonHost(buttonElement.element) &&
      !dropdownPattern &&
      !linkPattern &&
      !cardPattern &&
      !nonNativeIconOnlyPattern &&
      !triggerClickPattern &&
      !nonNativeButtonPattern &&
      !hasIgnoredButtonClass(buttonElement.element) &&
      !hasSupportedStaticButtonClasses(classes) &&
      (!dynamicLegacyButtonClass || hasUnsupportedStaticButtonVisualClass(classes));
    const hasHardStopPattern =
      dropdownPattern ||
      linkPattern ||
      cardPattern ||
      nonNativeIconOnlyPattern ||
      triggerClickPattern ||
      nonNativeButtonPattern ||
      unsupportedStaticClasses;
    editButtonTemplateTodos(buttonElement.element, edits, {
      hasStaticButtonClass,
      hasHardStopPattern,
      dropdownPattern: hasStaticButtonClass && dropdownPattern,
      linkPattern: hasStaticButtonClass && linkPattern,
      cardPattern: hasStaticButtonClass && cardPattern,
      projectedIconOnlyContent: hasStaticButtonClass && projectedIconOnlyContent,
      iconOnlyMissingAccessibleName:
        hasStaticButtonClass &&
        isMigratableButtonHost(buttonElement.element) &&
        hasIconOnlyButtonClasses(classes) &&
        !hasIconOnlyAccessibleName(buttonElement.element),
      nonNativeIconOnlyPattern: hasStaticButtonClass && nonNativeIconOnlyPattern,
      triggerClickPattern: hasStaticButtonClass && triggerClickPattern,
      nonNativeButtonPattern:
        hasStaticButtonClass && !nonNativeIconOnlyPattern && !triggerClickPattern && nonNativeButtonPattern
    });
  }

  for (const candidate of getButtonCandidates(template)) {
    const symbolName = editStaticClasses(candidate, edits);
    if (symbolName) {
      editButtonReviewTodo(candidate.element, edits);
      standaloneImports.push({ moduleName: BUTTON_IMPORT_MODULE, symbolName });
    } else if (
      !hasDynamicLegacyButtonClassBinding(candidate.element) ||
      hasUnsupportedStaticButtonVisualClass(candidate.classes)
    ) {
      editUnsupportedStaticButtonClassesTodo(candidate.element, edits);
    }
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export const buttonMigration: ComponentMigrationDefinition = {
  id: 'button',
  countLegacyTemplateUsages: (template) => getLegacyButtonUsageElements(template).length,
  migrateTemplate: migrateButtonTemplate,
  migrateStyle: migrateButtonStyle,
  migrateSourceFile: (context) =>
    editStandaloneComponentImports(context, BUTTON_IMPORT_MODULE, {
      code: 'button.indirect-component-imports',
      message: 'Component imports use an indirect value. Add the required DF button imports after verifying its shape.'
    })
};
