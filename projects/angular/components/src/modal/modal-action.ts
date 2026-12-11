import { Directive, input } from '@angular/core';
import { injectDfModalApi } from './modal';

/**
 * Closes the containing modal when the host button is clicked.
 *
 * Pass a value to `dfModalClose` to use it as the successful modal result. A bare `dfModalClose` closes with
 * `undefined`. Closing bypasses `disableUserDismissal`. Add `dfButton` separately for standard DF button visuals.
 *
 * @since 22.1
 */
@Directive({
  selector: 'button[dfModalClose]',
  host: { type: 'button', '(click)': 'modal.close(result())' }
})
export class DfModalClose {
  /**
   * Successful result returned by the modal.
   *
   * @defaultValue `undefined`
   */
  readonly result = input(undefined, {
    alias: 'dfModalClose',
    transform: (value: unknown) => (value === '' ? undefined : value)
  });

  private readonly modal = injectDfModalApi();
}

/**
 * Dismisses the containing modal when the host button is clicked.
 *
 * Dismissal uses the user-initiated `cancel` reason and therefore respects `disableUserDismissal`. Add `dfButton`
 * separately for standard DF button visuals.
 *
 * @since 22.1
 */
@Directive({
  selector: 'button[dfModalDismiss]',
  host: { type: 'button', '(click)': "modal.dismiss('cancel')" }
})
export class DfModalDismiss {
  private readonly modal = injectDfModalApi();
}
