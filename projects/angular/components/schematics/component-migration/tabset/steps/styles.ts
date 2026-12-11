import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_TABSET_CLASSES = new Set([
  'nav',
  'nav-tabs',
  'nav-item',
  'nav-link',
  'nav-justified',
  'nav-fill',
  'nav-sm',
  'tab-content',
  'tab-pane',
  'secondary'
]);

const LEGACY_TABSET_ATTRIBUTES = new Set(['ngbNav', 'ngbNavItem', 'ngbNavLink', 'ngbNavOutlet', 'ngbNavPane']);

export function migrateTabsetStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'tabset',
    classes: LEGACY_TABSET_CLASSES,
    attributes: LEGACY_TABSET_ATTRIBUTES
  });
}
