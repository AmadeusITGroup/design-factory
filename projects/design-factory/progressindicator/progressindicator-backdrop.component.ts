import { Component, computed, input } from '@angular/core';

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead.
 */
@Component({
  selector: 'df-progressindicator-backdrop',
  template: '',
  host: {
    '[class]': 'classes()'
  }
})
export class DfProgressIndicatorBackdropComponent {
  readonly backdropClass = input<string>();
  readonly isGlobalBackdrop = input(true);

  readonly classes = computed(
    () =>
      `df-progressindicator-backdrop position-absolute start-0 end-0 top-0 bottom-0 opacity-50 ${this.backdropClass() || ''} df-progressindicator-backdrop${
        this.isGlobalBackdrop() ? '-global' : '-contextual'
      }`
  );
}
