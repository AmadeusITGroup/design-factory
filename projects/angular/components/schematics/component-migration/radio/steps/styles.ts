import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_RADIO_CLASSES = new Set(['form-check', 'form-check-input', 'form-check-label']);

export function migrateRadioStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'radio',
    classes: LEGACY_RADIO_CLASSES
  });
}
