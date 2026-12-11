import {
  BADGE_APPEARANCE_MAP,
  BADGE_SIZE_MAP,
  BadgeTodoCode,
  DEFAULT_BADGE_TYPE,
  LEGACY_BADGE_CLASS,
  LEGACY_CLOSABLE_CLASS,
  LEGACY_DOT_CLASS,
  LEGACY_LIGHT_TYPE,
  LEGACY_OUTLINE_CLASS_PREFIX,
  LEGACY_ROUNDED_PILL_CLASS,
  LEGACY_SIZE_CLASSES,
  LEGACY_SOFT_CLASS_SUFFIX,
  LegacyBadgeAppearance,
  LegacyBadgeSize,
  LIGHT_REPLACEMENT_TYPE,
  SUPPORTED_BADGE_TYPES,
  TAG_APPEARANCE_MAP,
  TAG_SIZE_MAP
} from '../constants';

export interface LegacyBadgeClasses {
  /** Legacy color as written in the class (`light` included), `undefined` without color class. */
  type?: string;
  appearance: LegacyBadgeAppearance;
  size?: LegacyBadgeSize;
  roundedPill: boolean;
  /** Tokens to remove from the host `class` attribute. */
  legacyTokens: Set<string>;
}

const COLOR_CLASS = /^bg-(.+?)(-soft)?$/;

export function isSupportedLegacyColor(color: string): boolean {
  return SUPPORTED_BADGE_TYPES.has(color) || color === LEGACY_LIGHT_TYPE;
}

export function parseColorClass(token: string): { type: string; appearance: LegacyBadgeAppearance } | null {
  if (token.startsWith(LEGACY_OUTLINE_CLASS_PREFIX)) {
    const type = token.slice(LEGACY_OUTLINE_CLASS_PREFIX.length);
    return isSupportedLegacyColor(type) ? { type, appearance: 'outline' } : null;
  }

  const match = COLOR_CLASS.exec(token);
  if (match && isSupportedLegacyColor(match[1])) {
    return { type: match[1], appearance: match[2] === LEGACY_SOFT_CLASS_SUFFIX ? 'soft' : 'solid' };
  }
  return null;
}

/** Parses the static legacy badge classes of a supported (not skipped) badge. */
export function parseLegacyBadgeClasses(tokens: string[]): LegacyBadgeClasses {
  const parsed: LegacyBadgeClasses = { appearance: 'solid', roundedPill: false, legacyTokens: new Set() };
  let dot = false;

  for (const token of tokens) {
    const color = parseColorClass(token);
    const size = LEGACY_SIZE_CLASSES.get(token);
    if (color) {
      parsed.type ??= color.type;
      parsed.appearance = color.appearance;
    } else if (size) {
      parsed.size = size;
    } else if (token === LEGACY_DOT_CLASS) {
      dot = true;
    } else if (token === LEGACY_ROUNDED_PILL_CLASS) {
      parsed.roundedPill = true;
    } else if (token !== LEGACY_BADGE_CLASS && token !== LEGACY_CLOSABLE_CLASS) {
      continue;
    }
    parsed.legacyTokens.add(token);
  }

  if (dot) {
    parsed.appearance = 'dot';
  }
  return parsed;
}

/** New `type` value, `light` mapped to its replacement. */
export function getMappedType(classes: LegacyBadgeClasses): string | undefined {
  return classes.type === LEGACY_LIGHT_TYPE ? LIGHT_REPLACEMENT_TYPE : classes.type;
}

/** `df-badge` inputs, default values omitted. */
export function getBadgeInputs(classes: LegacyBadgeClasses): string[] {
  const type = getMappedType(classes);
  const size = classes.size && BADGE_SIZE_MAP[classes.size];
  const appearance = BADGE_APPEARANCE_MAP[classes.appearance];
  return [
    type && type !== DEFAULT_BADGE_TYPE ? `type="${type}"` : null,
    size ? `size="${size}"` : null,
    appearance ? `appearance="${appearance}"` : null
  ].filter((input): input is string => !!input);
}

/** `df-tag` / `df-tag-button` inputs, default values omitted. Dot badges are never tags (skipped). */
export function getTagInputs(classes: LegacyBadgeClasses): string[] {
  const type = getMappedType(classes);
  const size = classes.size && TAG_SIZE_MAP[classes.size];
  const appearance = TAG_APPEARANCE_MAP[classes.appearance];
  return [
    type && type !== DEFAULT_BADGE_TYPE ? `type="${type}"` : null,
    size ? `size="${size}"` : null,
    appearance ? `appearance="${appearance}"` : null
  ].filter((input): input is string => !!input);
}

export type BadgeLossyTodoCode = Extract<
  BadgeTodoCode,
  'badge.appearance-changed' | 'badge.size-changed' | 'badge.light-color' | 'badge.rounded-pill'
>;

/** Lossy `df-badge` mappings that need a review. */
export function getBadgeLossyTodoCodes(classes: LegacyBadgeClasses): BadgeLossyTodoCode[] {
  const codes: BadgeLossyTodoCode[] = [];
  if (classes.appearance === 'soft' || classes.appearance === 'outline') {
    codes.push('badge.appearance-changed');
  }
  if (classes.size === 'xl') {
    codes.push('badge.size-changed');
  }
  if (classes.type === LEGACY_LIGHT_TYPE) {
    codes.push('badge.light-color');
  }
  if (classes.roundedPill) {
    codes.push('badge.rounded-pill');
  }
  return codes;
}

/** Lossy `df-tag` / `df-tag-button` mappings that need a review. */
export function getTagLossyTodoCodes(classes: LegacyBadgeClasses): BadgeLossyTodoCode[] {
  const codes: BadgeLossyTodoCode[] = [];
  if (classes.appearance === 'solid') {
    codes.push('badge.appearance-changed');
  }
  if (classes.size === 'sm' || classes.size === 'xl') {
    codes.push('badge.size-changed');
  }
  if (classes.type === LEGACY_LIGHT_TYPE) {
    codes.push('badge.light-color');
  }
  if (classes.roundedPill) {
    codes.push('badge.rounded-pill');
  }
  return codes;
}
