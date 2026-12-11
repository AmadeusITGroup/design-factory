import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_BUTTON_CLASSES = new Set([
  'btn',
  'btn-primary',
  'btn-outline-primary',
  'btn-neutral',
  'btn-outline-neutral',
  'btn-danger',
  'btn-outline-danger',
  'btn-success',
  'btn-outline-success',
  'btn-info',
  'btn-outline-info',
  'btn-warning',
  'btn-outline-warning',
  'btn-tip',
  'btn-outline-tip',
  'btn-chromatic1',
  'btn-outline-chromatic1',
  'btn-chromatic2',
  'btn-outline-chromatic2',
  'btn-secondary',
  'btn-outline-secondary',
  'btn-light',
  'btn-outline-light',
  'btn-dark',
  'btn-outline-dark',
  'btn-link',
  'btn-sm',
  'btn-lg',
  'df-btn-tertiary',
  'df-btn-transparent',
  'df-btn-icononly',
  'df-btn-primary-mirror',
  'df-btn-outline-primary-mirror',
  'df-btn-neutral-mirror',
  'df-btn-outline-neutral-mirror',
  'df-btn-danger-mirror',
  'df-btn-outline-danger-mirror'
]);

export function migrateButtonStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'button',
    classes: LEGACY_BUTTON_CLASSES
  });
}
