import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

export function migrateCheckboxStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'checkbox',
    classes: new Set(['form-check', 'form-check-inline', 'form-check-input', 'form-check-label', 'btn-check'])
  });
}
