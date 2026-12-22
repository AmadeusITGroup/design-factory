import { booleanAttribute, Component, input } from '@angular/core';
import { useDfButtonSpinnerStyles } from './button-spinner-styles';

/**
 * A decorative spinner to insert in a `dfButton` while it is loading.
 *
 * Note that this component is in the `@design-factory/angular/progressindicator/button` entry point.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-button-spinner',
  host: {
    class: 'df-button-spinner',
    'aria-hidden': 'true',
    '[class.df-button-spinner-replace-label]': 'replaceLabel()'
  },
  template: ''
})
export class DfButtonSpinner {
  /** Hide the rest of the button content, keeping its size, and center the spinner. */
  readonly replaceLabel = input(false, { transform: booleanAttribute });

  constructor() {
    useDfButtonSpinnerStyles();
  }
}
