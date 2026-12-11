import { Component, ViewEncapsulation, input } from '@angular/core';

/**
 * Orientation of a `<df-separator>`.
 */
export type DfSeparatorOrientation = 'horizontal' | 'vertical';

/**
 * Visual separator between two regions of content.
 *
 * Replaces the legacy `<hr>` and `.vertical-separator` usages. Spacing is the consumer's
 * responsibility — apply margins on the host or wrapping element.
 *
 * @since 22.0.0
 */
@Component({
  selector: 'df-separator',
  template: '',
  host: {
    role: 'separator',
    class: 'df-separator',
    '[attr.aria-orientation]': 'orientation()',
    '[class.df-separator-horizontal]': "orientation() === 'horizontal'",
    '[class.df-separator-vertical]': "orientation() === 'vertical'"
  },
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/separator';"
})
export class DfSeparator {
  /**
   * Separator orientation.
   *
   * Supported orientations: `'horizontal'`, `'vertical'`.
   *
   * @defaultValue `'horizontal'`
   */
  readonly orientation = input<DfSeparatorOrientation>('horizontal');
}
