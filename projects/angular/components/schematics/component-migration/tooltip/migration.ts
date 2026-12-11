import { TmplAstElement } from '@angular/compiler';
import { createTemplateMigrationResult } from '../shared/template-result';
import { findTemplateElements, TemplateEdit } from '../shared/template-edits';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { editTooltipElement, hasTooltipI18nAttribute } from './steps/template-attributes';
import { migrateTooltipStyle } from './steps/styles';
import { editTooltipTemplateTodos } from './steps/template-todos';
import { editTooltipImports } from './steps/tooltip-imports';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';

const TOOLTIP_IMPORT: StandaloneImportRequirement = {
  moduleName: '@design-factory/angular/tooltip',
  symbolName: 'DfTooltip'
};

const OVERFLOW_TOOLTIP_IMPORT: StandaloneImportRequirement = {
  moduleName: '@design-factory/angular/tooltip/overflow',
  symbolName: 'DfOverflowTooltip'
};

function getTooltipElements(template: string): TmplAstElement[] {
  return findTemplateElements(
    template,
    (element) =>
      element.attributes.some((attribute) => attribute.name === 'ngbTooltip') ||
      hasTooltipI18nAttribute(element) ||
      element.inputs.some((input) => input.name === 'ngbTooltip')
  );
}

function getTemplateReferenceNames(template: string): Set<string> {
  const names = new Set<string>();
  const templateRefPattern = /<ng-template\b[^>]*#([A-Za-z_$][\w$-]*)/g;
  let match = templateRefPattern.exec(template);

  while (match) {
    names.add(match[1]);
    match = templateRefPattern.exec(template);
  }

  return names;
}

function migrateTooltipTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];
  let needsTooltipImport = false;
  let needsOverflowTooltipImport = false;

  for (const element of getTooltipElements(template)) {
    const result = editTooltipElement(element, { templateReferenceNames: getTemplateReferenceNames(template) }, edits);
    editTooltipTemplateTodos(element, edits, { ...result.todos, migrated: result.migrated, overflow: result.overflow });
    if (result.migrated) {
      if (result.overflow) {
        needsOverflowTooltipImport = true;
      } else {
        needsTooltipImport = true;
      }
    }
  }

  if (needsTooltipImport) {
    standaloneImports.push(TOOLTIP_IMPORT);
  }
  if (needsOverflowTooltipImport) {
    standaloneImports.push(OVERFLOW_TOOLTIP_IMPORT);
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

function migrateTooltipSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  return editTooltipImports(context);
}

export const tooltipMigration: ComponentMigrationDefinition = {
  id: 'tooltip',
  countLegacyTemplateUsages: (template) => getTooltipElements(template).length,
  migrateTemplate: migrateTooltipTemplate,
  migrateStyle: migrateTooltipStyle,
  migrateSourceFile: migrateTooltipSourceFile,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbTooltipConfig'])
};
