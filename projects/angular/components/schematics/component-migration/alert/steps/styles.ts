import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_ALERT_CLASSES = new Set([
  'alert',
  'alert-success',
  'alert-info',
  'alert-warning',
  'alert-danger',
  'alert-tip',
  'alert-neutral',
  'alert-chromatic1',
  'alert-chromatic2',
  'alert-primary',
  'alert-secondary',
  'alert-light',
  'alert-dark',
  'alert-dismissible',
  'alert-heading',
  'alert-link',
  'df-page-alert',
  'df-card-alert',
  'df-superheader',
  'df-alert-sm',
  'df-alert-lg',
  'df-alert-collapse-main-text',
  'df-alert-collapsed-text',
  'df-insert-icon'
]);

const LEGACY_ALERT_ATTRIBUTES = new Set(['dfInsertAlertIcon']);
const LEGACY_ALERT_ELEMENTS = new Set(['ngb-alert']);

export function migrateAlertStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'alert',
    classes: LEGACY_ALERT_CLASSES,
    attributes: LEGACY_ALERT_ATTRIBUTES,
    elements: LEGACY_ALERT_ELEMENTS
  });
}
