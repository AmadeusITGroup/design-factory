import { Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute } from '@angular/core';

/**
 * Shape of a `<df-skeleton>`.
 */
export type DfSkeletonVariant = 'text' | 'circle' | 'rectangle' | 'form-field' | 'button';

/**
 * Predefined height of a `'form-field'` or `'button'` skeleton, matching the DF input and button sizes.
 */
export type DfSkeletonSize = 'sm' | 'md' | 'lg';

const sizes: readonly string[] = ['sm', 'md', 'lg'] satisfies DfSkeletonSize[];

/**
 * Loading placeholder that stands in for content that is not available yet.
 *
 * The application chooses the shape, size and number of skeletons, and decides when to show them. The skeleton is
 * decorative and hidden from assistive technologies, so the surrounding region should expose the loading state, for
 * example with `aria-busy`.
 *
 * @since 23.0.0
 */
@Component({
  selector: 'df-skeleton',
  template: `
    @if (variant() === 'text') {
      @for (line of lines(); track line) {
        <span class="df-skeleton-line df-skeleton-shape" [style.height]="height()"></span>
      }
    }
  `,
  host: {
    'aria-hidden': 'true',
    class: 'df-skeleton',
    '[class]': "'df-skeleton-' + variant()",
    '[class.df-skeleton-shape]': "variant() !== 'text'",
    '[class.df-skeleton-animated]': 'animated()',
    '[style.width]': 'width()',
    '[class.df-skeleton-sm]': "size() === 'sm'",
    '[class.df-skeleton-lg]': "size() === 'lg'",
    '[style.height]': "variant() === 'text' || size() ? null : height()"
  },
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/skeleton';"
})
export class DfSkeleton {
  /**
   * Shape of the skeleton.
   *
   * Supported variants: `'text'`, `'circle'`, `'rectangle'`, `'form-field'`, `'button'`.
   *
   * @defaultValue `'text'`
   */
  readonly variant = input<DfSkeletonVariant>('text');

  /**
   * Width as a CSS length or percentage, for example `'8rem'` or `'60%'`.
   *
   * When not set, each variant uses its own default width.
   */
  readonly width = input<string>();

  /**
   * Height as a CSS length, for example `'1em'` or `'3rem'`.
   *
   * For the `'text'` variant each line matches the height of the surrounding text by default. When provided, `height`
   * overrides the height of each line.
   *
   * For the `'form-field'` and `'button'` variants, `'sm'`, `'md'` and `'lg'` apply the height and border radius of
   * the matching DF input and button size. Without a height, they use the `'md'` size.
   */
  // `string & {}` accepts any string while keeping the size literals in editor autocomplete
  readonly height = input<DfSkeletonSize | (string & {})>();

  /**
   * Number of lines. Only applies to the `'text'` variant.
   *
   * @defaultValue `1`
   */
  readonly rows = input(1, { transform: (value: unknown) => Math.max(1, Math.floor(numberAttribute(value, 1))) });

  /**
   * Whether the skeleton is animated. The animation is disabled when the user prefers reduced motion.
   *
   * @defaultValue `false`
   */
  readonly animated = input(true, { transform: booleanAttribute });

  private readonly size = computed(() => {
    const variant = this.variant();
    if (variant !== 'form-field' && variant !== 'button') {
      return undefined;
    }
    const height = this.height();
    return height && sizes.includes(height) ? (height as DfSkeletonSize) : undefined;
  });

  private readonly lines = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
}
