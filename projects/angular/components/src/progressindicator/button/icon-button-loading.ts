import { booleanAttribute, Directive, input } from '@angular/core';
import { useDfButtonSpinnerStyles } from './button-spinner-styles';

/**
 * Loading state of a `dfIconButton`, which cannot contain a `df-button-spinner`: the icon is replaced by a spinner.
 *
 * The button stays focusable and its activation is not blocked: the application must ignore it while loading.
 *
 * Note that this directive is in the `@design-factory/angular/progressindicator/button` entry point.
 *
 * @since 23.0
 */
@Directive({
  selector: 'button[dfIconButton][dfIconButtonLoading], a[dfIconButton][dfIconButtonLoading]',
  host: {
    '[class.df-btn-loading]': 'dfIconButtonLoading()'
  }
})
export class DfIconButtonLoading {
  /** Whether the button is loading. */
  readonly dfIconButtonLoading = input(false, { transform: booleanAttribute });

  constructor() {
    useDfButtonSpinnerStyles();
  }
}
