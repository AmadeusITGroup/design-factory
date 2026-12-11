import {
  LEGACY_BADGE_CLASS,
  LEGACY_CLOSABLE_CLASS,
  LEGACY_DOT_CLASS,
  LEGACY_ICON_CLASS,
  LEGACY_OUTLINE_CLASS_PREFIX,
  LEGACY_SIZE_CLASSES
} from '../constants';
import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_BADGE_CLASSES = new Set([
  LEGACY_BADGE_CLASS,
  LEGACY_DOT_CLASS,
  LEGACY_ICON_CLASS,
  LEGACY_CLOSABLE_CLASS,
  ...LEGACY_SIZE_CLASSES.keys()
]);

export function migrateBadgeStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'badge',
    classes: LEGACY_BADGE_CLASSES,
    classPrefixes: new Set([LEGACY_OUTLINE_CLASS_PREFIX])
  });
}
