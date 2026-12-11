import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_TOOLTIP_CLASSES = new Set([
  'tooltip',
  'tooltip-inner',
  'tooltip-arrow',
  'tooltip-inner-sm',
  'tooltip-inner-lg',
  'bs-tooltip-top',
  'bs-tooltip-end',
  'bs-tooltip-bottom',
  'bs-tooltip-start',
  'bs-tooltip-auto'
]);

const LEGACY_TOOLTIP_ATTRIBUTES = new Set(['ngbTooltip', 'dfTooltipTruncate']);
const LEGACY_TOOLTIP_ELEMENTS = new Set(['ngb-tooltip-window']);

export function migrateTooltipStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'tooltip',
    classes: LEGACY_TOOLTIP_CLASSES,
    attributes: LEGACY_TOOLTIP_ATTRIBUTES,
    elements: LEGACY_TOOLTIP_ELEMENTS
  });
}
