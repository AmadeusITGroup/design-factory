import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';
import { migrateLegacyStyleSelectors } from '../../shared/style-todos';

const LEGACY_DROPDOWN_CLASSES = new Set([
  'dropdown',
  'dropup',
  'dropend',
  'dropstart',
  'dropup-center',
  'dropdown-center',
  'dropdown-menu',
  'dropdown-item',
  'dropdown-item-text',
  'dropdown-header',
  'dropdown-toggle',
  'dropdown-toggle-split',
  'dropdown-menu-dark',
  'dropdown-menu-right',
  'dropdown-menu-end',
  'dropdown-menu-left',
  'dropdown-menu-start',
  'dropdown-menu-sm-start',
  'dropdown-menu-sm-end',
  'dropdown-menu-md-start',
  'dropdown-menu-md-end',
  'dropdown-menu-lg-start',
  'dropdown-menu-lg-end',
  'dropdown-menu-xl-start',
  'dropdown-menu-xl-end',
  'dropdown-menu-xxl-start',
  'dropdown-menu-xxl-end',
  'dropdown-menu-xxxl-start',
  'dropdown-menu-xxxl-end',
  'dropdown-menu-sm',
  'dropdown-menu-lg',
  'df-dropdown-menu-sm',
  'df-dropdown-menu-lg',
  'df-standalone-dropdown-toggle',
  'df-dropdown-split'
]);

const LEGACY_DROPDOWN_ATTRIBUTES = new Set([
  'ngbDropdown',
  'ngbDropdownMenu',
  'ngbDropdownToggle',
  'ngbDropdownAnchor',
  'ngbDropdownItem'
]);

export function migrateDropdownStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'dropdown',
    classes: LEGACY_DROPDOWN_CLASSES,
    attributes: LEGACY_DROPDOWN_ATTRIBUTES
  });
}
