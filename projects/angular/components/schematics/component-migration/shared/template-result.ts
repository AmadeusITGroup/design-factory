import { ComponentMigrationTemplateResult, StandaloneImportRequirement } from './types';
import { applyTemplateEdits, TemplateEdit } from './template-edits';

export function createTemplateMigrationResult(
  template: string,
  edits: TemplateEdit[],
  standaloneImports?: StandaloneImportRequirement[]
): ComponentMigrationTemplateResult {
  return {
    content: applyTemplateEdits(template, edits),
    changes: edits.length,
    standaloneImports
  };
}
