import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_POPOVER_CLASSES = new Set([
  'popover',
  'popover-header',
  'popover-body',
  'popover-arrow',
  'popover-sm',
  'popover-lg',
  'bs-popover-top',
  'bs-popover-end',
  'bs-popover-bottom',
  'bs-popover-start',
  'bs-popover-auto'
]);

const LEGACY_POPOVER_ATTRIBUTES = new Set(['ngbPopover']);
const LEGACY_POPOVER_ELEMENTS = new Set(['ngb-popover-window']);

export function migratePopoverStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'popover',
    classes: LEGACY_POPOVER_CLASSES,
    attributes: LEGACY_POPOVER_ATTRIBUTES,
    elements: LEGACY_POPOVER_ELEMENTS
  });
}
