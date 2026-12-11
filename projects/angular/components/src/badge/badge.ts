import { Component, input, ViewEncapsulation } from '@angular/core';
import type { DfBadgeAppearance, DfBadgeSize, DfBadgeType } from './badge.types';

/**
 * Read-only label for status, notification, or supplementary information.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-badge',
  template: `
    @if (appearance() === 'dot') {
      <span class="df-badge-dot-indicator" aria-hidden="true"></span>
    }
    <ng-content />
  `,
  host: {
    class: 'df-badge',
    '[class.df-badge-success]': "type() === 'success'",
    '[class.df-badge-info]': "type() === 'info'",
    '[class.df-badge-warning]': "type() === 'warning'",
    '[class.df-badge-danger]': "type() === 'danger'",
    '[class.df-badge-neutral]': "type() === 'neutral'",
    '[class.df-badge-tip]': "type() === 'tip'",
    '[class.df-badge-chromatic1]': "type() === 'chromatic1'",
    '[class.df-badge-chromatic2]': "type() === 'chromatic2'",
    '[class.df-badge-white]': "type() === 'white'",
    '[class.df-badge-sm]': "size() === 'sm'",
    '[class.df-badge-lg]': "size() === 'lg'",
    '[class.df-badge-solid]': "appearance() === 'solid'",
    '[class.df-badge-dot]': "appearance() === 'dot'"
  },
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/badge';"
})
export class DfBadge {
  /**
   * Semantic type of the badge.
   *
   * @defaultValue `'info'`
   */
  readonly type = input<DfBadgeType>('info');

  /**
   * Badge size.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<DfBadgeSize>('md');

  /**
   * Visual appearance of the badge. The dot is decorative; projected content remains its accessible name.
   *
   * @defaultValue `'solid'`
   */
  readonly appearance = input<DfBadgeAppearance>('solid');
}
