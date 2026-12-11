import { editStandaloneComponentImportsForModules } from '../shared/component-imports';
import { createTemplateMigrationResult } from '../shared/template-result';
import { TemplateEdit } from '../shared/template-edits';
import {
  ComponentMigrationDefinition,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { BADGE_IMPORT_MODULE, TAG_IMPORT_MODULE } from './constants';
import { editBadgeCandidate } from './steps/badge';
import { getBadgeCandidates } from './steps/classify';
import { editTagCandidate } from './steps/tag';
import { editTagButtonCandidate } from './steps/tag-button';
import { migrateBadgeStyle } from './steps/styles';
import { BADGE_INDIRECT_IMPORTS_TODO, editBadgeTodos } from './steps/template-todos';

function migrateBadgeTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  for (const candidate of getBadgeCandidates(template)) {
    if (candidate.skip) {
      editBadgeTodos(candidate.element, [{ code: candidate.skip, detail: candidate.skipDetail }], edits);
    } else if (candidate.target === 'badge') {
      standaloneImports.push(editBadgeCandidate(candidate.element, edits));
    } else if (candidate.target === 'tag-button') {
      standaloneImports.push(editTagButtonCandidate(candidate.element, edits));
    } else {
      standaloneImports.push(editTagCandidate(candidate.element, edits));
    }
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export const badgeMigration: ComponentMigrationDefinition = {
  id: 'badge',
  countLegacyTemplateUsages: (template) => getBadgeCandidates(template).length,
  migrateTemplate: migrateBadgeTemplate,
  migrateStyle: migrateBadgeStyle,
  migrateSourceFile: (context) =>
    editStandaloneComponentImportsForModules(
      context,
      [BADGE_IMPORT_MODULE, TAG_IMPORT_MODULE],
      BADGE_INDIRECT_IMPORTS_TODO
    )
};
