import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_TOAST_CLASSES = new Set([
  'toast',
  'toast-body',
  'toast-header',
  'toast-success',
  'toast-info',
  'toast-warning',
  'toast-danger',
  'toast-tip',
  'df-toast-subtle',
  'df-toast-light',
  'df-toast-action',
  'df-insert-icon'
]);

const LEGACY_TOAST_ATTRIBUTES = new Set(['dfInsertToastIcon']);
const LEGACY_TOAST_ELEMENTS = new Set(['ngb-toast']);

export function migrateToastStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'toast',
    classes: LEGACY_TOAST_CLASSES,
    attributes: LEGACY_TOAST_ATTRIBUTES,
    elements: LEGACY_TOAST_ELEMENTS
  });
}
