import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_LIST_GROUP_CLASSES = new Set([
  'list-group',
  'list-group-item',
  'list-group-item-action',
  'list-group-flush',
  'df-list-group-sm',
  'df-list-group-lg'
]);

export function migrateListGroupStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'list-group',
    classes: LEGACY_LIST_GROUP_CLASSES,
    classPrefixes: new Set(['list-group-item-'])
  });
}
