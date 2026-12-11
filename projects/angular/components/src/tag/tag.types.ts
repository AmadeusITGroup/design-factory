import type { DfBadgeSize, DfBadgeType } from '@design-factory/angular/badge';

/**
 * Semantic types supported by DF tags.
 *
 * @since 22.1
 */
export type DfTagType = DfBadgeType;

/**
 * Sizes supported by DF tags.
 *
 * @since 22.1
 */
export type DfTagSize = Exclude<DfBadgeSize, 'sm'>;

/**
 * Visual appearances supported by DF tags.
 *
 * @since 22.1
 */
export type DfTagAppearance = 'soft' | 'outline';
