import { TmplAstElement } from '@angular/compiler';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { createTemplateMigrationResult } from '../shared/template-result';
import { findTemplateElements, TemplateEdit } from '../shared/template-edits';
import { ComponentMigrationDefinition, ComponentMigrationTemplateResult } from '../shared/types';
import { editRatingImports } from './steps/rating-imports';
import { migrateRatingStyle } from './steps/styles';
import { editRatingElement } from './steps/template';

function getRatingElements(template: string): TmplAstElement[] {
  return findTemplateElements(template, (element) => element.name === 'ngb-rating');
}

function migrateRatingTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const elements = getRatingElements(template);

  for (const element of elements) {
    editRatingElement(element, edits);
  }

  return createTemplateMigrationResult(
    template,
    edits,
    elements.length > 0 ? [{ moduleName: '@design-factory/angular/rating', symbolName: 'DfRating' }] : []
  );
}

export const ratingMigration: ComponentMigrationDefinition = {
  id: 'rating',
  countLegacyTemplateUsages: (template) => getRatingElements(template).length,
  migrateTemplate: migrateRatingTemplate,
  migrateStyle: migrateRatingStyle,
  migrateSourceFile: editRatingImports,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbRatingConfig'])
};
