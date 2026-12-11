import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_RATING_CLASSES = new Set(['df-rating-decimal', 'df-rating-decimal-half', 'df-rating-tiny']);
const LEGACY_RATING_ELEMENTS = new Set(['ngb-rating']);

export function migrateRatingStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'rating',
    classes: LEGACY_RATING_CLASSES,
    elements: LEGACY_RATING_ELEMENTS
  });
}
