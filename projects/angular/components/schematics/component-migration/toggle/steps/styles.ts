import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_TOGGLE_CLASSES = new Set([
  'form-switch',
  'form-switch-sm',
  'df-form-switch-container',
  'df-form-switch-name',
  'df-form-switch-name-disabled',
  'df-switch-primary',
  'df-switch-success',
  'df-toggle-primary'
]);

export function migrateToggleStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'toggle',
    classes: LEGACY_TOGGLE_CLASSES
  });
}
