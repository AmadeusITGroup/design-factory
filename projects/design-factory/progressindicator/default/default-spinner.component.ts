import { Component, input, booleanAttribute } from '@angular/core';

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead.
 */
@Component({
  selector: 'df-default-spinner',
  templateUrl: './default-spinner.component.html'
})
export class DfDefaultSpinnerComponent {
  readonly isGlobalSpinner = input(false, { transform: booleanAttribute });
  readonly contentClass = input('spinner-border text-primary');
  readonly ariaLabel = input<string>();
}
