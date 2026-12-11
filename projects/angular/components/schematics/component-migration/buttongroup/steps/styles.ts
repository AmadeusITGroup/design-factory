import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_BUTTONGROUP_CLASSES = new Set([
  'btn-group',
  'btn-group-vertical',
  'btn-group-sm',
  'btn-group-lg',
  'btn-toolbar',
  'btn-check',
  'btn-group-toggle',
  'df-btn-group-spaced'
]);

export function migrateButtongroupStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'buttongroup',
    classes: LEGACY_BUTTONGROUP_CLASSES
  });
}
