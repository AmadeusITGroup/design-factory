import { editStandaloneComponentImports } from '../../shared/component-imports';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const FORM_FIELD_IMPORT_MODULE = '@design-factory/angular/form-field';
const TOGGLE_IMPORT_MODULE = '@design-factory/angular/toggle';

export function migrateToggleSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const indirectImportsTodo = {
    code: 'toggle.indirect-component-imports',
    message: 'Component imports use an indirect value. Add DfLabel and DfToggle after verifying its shape.'
  };
  return editStandaloneComponentImports(context, [TOGGLE_IMPORT_MODULE, FORM_FIELD_IMPORT_MODULE], indirectImportsTodo);
}
