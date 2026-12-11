import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_SEPARATOR_CLASSES = new Set(['vertical-separator', 'dropdown-divider']);
const LEGACY_SEPARATOR_ELEMENTS = new Set(['hr']);

export function migrateSeparatorStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'separator',
    classes: LEGACY_SEPARATOR_CLASSES,
    elements: LEGACY_SEPARATOR_ELEMENTS
  });
}
