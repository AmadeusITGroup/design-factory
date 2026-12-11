import { TmplAstElement } from '@angular/compiler';
import { createTemplateMigrationResult } from '../shared/template-result';
import { findTemplateElements, TemplateEdit } from '../shared/template-edits';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { countDropdownWrapperUsage, editDropdownWrapper } from './steps/template-attributes';
import { editDropdownImports } from './steps/dropdown-imports';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { migrateDropdownStyle } from './steps/styles';

function getDropdownElements(template: string): TmplAstElement[] {
  return findTemplateElements(template, countDropdownWrapperUsage);
}

function getTemplateReferenceNames(template: string): Set<string> {
  const names = new Set<string>();
  const templateRefPattern = /#([A-Za-z_$][\w$-]*)/g;
  let match = templateRefPattern.exec(template);

  while (match) {
    names.add(match[1]);
    match = templateRefPattern.exec(template);
  }

  return names;
}

function migrateDropdownTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];
  const usedReferenceNames = getTemplateReferenceNames(template);

  for (const element of getDropdownElements(template)) {
    const result = editDropdownWrapper(element, { usedReferenceNames }, edits);
    standaloneImports.push(...result.standaloneImports);
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

function migrateDropdownSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  return editDropdownImports(context);
}

export const dropdownMigration: ComponentMigrationDefinition = {
  id: 'dropdown',
  countLegacyTemplateUsages: (template) => getDropdownElements(template).length,
  migrateTemplate: migrateDropdownTemplate,
  migrateStyle: migrateDropdownStyle,
  migrateSourceFile: migrateDropdownSourceFile,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbDropdownConfig'])
};
