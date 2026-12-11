import { StandaloneImportRequirement } from '../shared/types';

export const BADGE_IMPORT_MODULE = '@design-factory/angular/badge';
export const TAG_IMPORT_MODULE = '@design-factory/angular/tag';

export const BADGE_IMPORT: StandaloneImportRequirement = { moduleName: BADGE_IMPORT_MODULE, symbolName: 'DfBadge' };
export const TAG_IMPORT: StandaloneImportRequirement = { moduleName: TAG_IMPORT_MODULE, symbolName: 'DfTag' };
export const TAG_BUTTON_IMPORT: StandaloneImportRequirement = {
  moduleName: TAG_IMPORT_MODULE,
  symbolName: 'DfTagButton'
};

/** Already migrated elements, never detected as legacy badges. */
export const MIGRATED_BADGE_ELEMENTS = new Set(['df-badge', 'df-tag', 'df-tag-button']);

export const LEGACY_BADGE_CLASS = 'badge';
export const LEGACY_CLOSABLE_CLASS = 'df-closable';
export const LEGACY_DOT_CLASS = 'df-badge-dot';
export const LEGACY_ICON_CLASS = 'df-badge-icon';
export const LEGACY_ROUNDED_PILL_CLASS = 'rounded-pill';
export const LEGACY_OUTLINE_CLASS_PREFIX = 'df-badge-outline-';
export const LEGACY_SOFT_CLASS_SUFFIX = '-soft';

/** Types supported by `df-badge`, `df-tag` and `df-tag-button`. */
export const SUPPORTED_BADGE_TYPES = new Set([
  'success',
  'info',
  'warning',
  'danger',
  'neutral',
  'tip',
  'chromatic1',
  'chromatic2',
  'white'
]);

/** Default `type` of `df-badge`, omitted from migrated markup. */
export const DEFAULT_BADGE_TYPE = 'info';

/** Legacy `light` color, mapped to `neutral` with a `badge.light-color` TODO. */
export const LEGACY_LIGHT_TYPE = 'light';
export const LIGHT_REPLACEMENT_TYPE = 'neutral';

export type LegacyBadgeSize = 'sm' | 'lg' | 'xl';

/** Legacy size classes. The default size (`md`) has no class. */
export const LEGACY_SIZE_CLASSES: ReadonlyMap<string, LegacyBadgeSize> = new Map([
  ['df-badge-sm', 'sm'],
  ['df-badge-lg', 'lg'],
  ['df-badge-xl', 'xl']
]);

/** `df-badge` size per legacy size. */
export const BADGE_SIZE_MAP: Readonly<Record<LegacyBadgeSize, 'sm' | 'lg'>> = { sm: 'sm', lg: 'lg', xl: 'lg' };

/** `df-tag` / `df-tag-button` size per legacy size; `undefined` is the default (`md`). */
export const TAG_SIZE_MAP: Readonly<Record<LegacyBadgeSize, 'lg' | undefined>> = { sm: undefined, lg: 'lg', xl: 'lg' };

export type LegacyBadgeAppearance = 'solid' | 'soft' | 'outline' | 'dot';

/** `df-badge` appearance per legacy appearance; `undefined` is the default (`solid`). */
export const BADGE_APPEARANCE_MAP: Readonly<Record<LegacyBadgeAppearance, 'dot' | undefined>> = {
  solid: undefined,
  soft: undefined,
  outline: undefined,
  dot: 'dot'
};

/** Tag appearance per legacy appearance; `undefined` is the default (`soft`), `null` is unsupported. */
export const TAG_APPEARANCE_MAP: Readonly<Record<LegacyBadgeAppearance, 'outline' | undefined | null>> = {
  solid: undefined,
  soft: undefined,
  outline: 'outline',
  dot: null
};

export const BADGE_TODO_CODES = [
  'badge.review',
  'badge.tag-review',
  'badge.style',
  'badge.custom-styles',
  'badge.dynamic-classes',
  'badge.unsupported-color',
  'badge.light-color',
  'badge.appearance-changed',
  'badge.size-changed',
  'badge.rounded-pill',
  'badge.icon-color',
  'badge.dot-tag',
  'badge.interactive-closable',
  'badge.interactive-review',
  'badge.unsupported-close',
  'badge.interactive-without-role',
  'badge.native-interactive-host',
  'badge.key-handler',
  'badge.missing-aria-label',
  'badge.aria-label-review',
  'badge.close-handler',
  'badge.indirect-component-imports'
] as const;

export type BadgeTodoCode = (typeof BADGE_TODO_CODES)[number];
