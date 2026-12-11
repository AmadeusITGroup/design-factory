import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_BREADCRUMB_CLASSES = new Set([
  'breadcrumb',
  'breadcrumb-item',
  'breadcrumb-sm',
  'breadcrumb-lg',
  'df-breadcrumb-icon',
  'df-breadcrumb-item-icon'
]);

export function migrateBreadcrumbStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'breadcrumb',
    classes: LEGACY_BREADCRUMB_CLASSES
  });
}
