import { Directive, input } from '@angular/core';
import type { DfTagAppearance, DfTagSize, DfTagType } from './tag.types';

/**
 * Shared visual directive for DF tag elements.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  host: {
    '[class.df-tag-success]': "type() === 'success'",
    '[class.df-tag-info]': "type() === 'info'",
    '[class.df-tag-warning]': "type() === 'warning'",
    '[class.df-tag-danger]': "type() === 'danger'",
    '[class.df-tag-neutral]': "type() === 'neutral'",
    '[class.df-tag-tip]': "type() === 'tip'",
    '[class.df-tag-chromatic1]': "type() === 'chromatic1'",
    '[class.df-tag-chromatic2]': "type() === 'chromatic2'",
    '[class.df-tag-white]': "type() === 'white'",
    '[class.df-tag-lg]': "size() === 'lg'",
    '[class.df-tag-soft]': "appearance() === 'soft'",
    '[class.df-tag-outline]': "appearance() === 'outline'"
  }
})
export class ɵDfTagVisual {
  /**
   * Semantic type of the tag.
   *
   * @defaultValue `'info'`
   */
  readonly type = input<DfTagType>('info');

  /**
   * Tag size.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<DfTagSize>('md');

  /**
   * Visual appearance of the tag.
   *
   * @defaultValue `'soft'`
   */
  readonly appearance = input<DfTagAppearance>('soft');
}
