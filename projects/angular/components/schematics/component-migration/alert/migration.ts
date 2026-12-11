import { TmplAstElement } from '@angular/compiler';
import { createTemplateMigrationResult } from '../shared/template-result';
import { findTemplateElements, TemplateEdit } from '../shared/template-edits';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult
} from '../shared/types';
import { editAlertImports } from './steps/alert-imports';
import { editAnimationInput } from './steps/animation-input';
import { editCloseOutput } from './steps/close-output';
import { editDismissibleInput } from './steps/dismissible-input';
import { editIconDirective } from './steps/icon-directive';
import { editIconDirectiveImports } from '../shared/icon-directive-imports';
import { editLegacyModuleImportTodos } from './steps/legacy-module-imports';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { editProgrammaticCloseTodos } from './steps/programmatic-close';
import { editSelector } from './steps/selector';
import { editStaticClasses } from './steps/static-classes';
import { editStaticType } from './steps/static-type';
import { migrateAlertStyle } from './steps/styles';
import { editAlertTemplateTodos } from './steps/template-todos';
import { editTemplateReference } from './steps/template-reference';

function getAlertElements(template: string): TmplAstElement[] {
  return findTemplateElements(template, (element) => element.name === 'ngb-alert');
}

function migrateAlertTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  for (const element of getAlertElements(template)) {
    editAlertTemplateTodos(element, edits);
    editIconDirective(element, edits);
    editAnimationInput(element, edits);
    editCloseOutput(element, edits);
    editDismissibleInput(element, edits);
    editStaticClasses(element, edits);
    editStaticType(element, edits);
    editTemplateReference(element, edits);
    editSelector(element, edits);
  }

  return createTemplateMigrationResult(template, edits);
}

function migrateAlertSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  return [
    ...editIconDirectiveImports(context),
    ...editAlertImports(context),
    ...editLegacyModuleImportTodos(context),
    ...editProgrammaticCloseTodos(context)
  ];
}

export const alertMigration: ComponentMigrationDefinition = {
  id: 'alert',
  countLegacyTemplateUsages: (template) => getAlertElements(template).length,
  migrateTemplate: migrateAlertTemplate,
  migrateStyle: migrateAlertStyle,
  migrateSourceFile: migrateAlertSourceFile,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbAlertConfig'])
};
