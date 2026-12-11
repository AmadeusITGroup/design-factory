import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_PAGINATION_CLASSES = new Set([
  'with-boundary-links',
  'df-custom-pages',
  'pagination',
  'pagination-sm',
  'pagination-lg',
  'page-item',
  'page-link',
  'ngb-custom-pages-item',
  'df-custom-pages-input',
  'df-pagination-secondary-elements'
]);
const LEGACY_PAGINATION_ELEMENTS = new Set(['ngb-pagination']);

export function migratePaginationStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'pagination',
    classes: LEGACY_PAGINATION_CLASSES,
    elements: LEGACY_PAGINATION_ELEMENTS
  });
}
