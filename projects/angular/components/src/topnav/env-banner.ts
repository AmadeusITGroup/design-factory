import { Component, ViewEncapsulation } from '@angular/core';

/**
 * The environment banner component, used to display a banner at the top of the page indicating the current environment (e.g., development, staging, production).
 *
 * See {@link https://design-factory.amadeus.net/components/topnav/developer#environment-banner|Design Factory example}
 * @since 21.1
 */
@Component({
  selector: 'df-env-banner',
  template: `<ng-content />`,
  styles: "@use '@design-factory/components-styles/topnav/env-banner';",
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-env-banner'
  }
})
export class DfEnvBanner {}
