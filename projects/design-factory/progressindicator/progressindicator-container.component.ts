import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { DfProgressIndicatorContentPosition } from './progressindicator-config';

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead.
 */
@Component({
  selector: 'df-progressindicator-container',
  encapsulation: ViewEncapsulation.None,
  template: ` <ng-content /> `,
  host: {
    '[class]': 'classes()'
  }
})
export class DfProgressIndicatorContainerComponent {
  private readonly DEFAULT_CLASS_POSITION = 'align-items-center justify-content-center';

  readonly containerClass = input<string>();
  readonly position = input<DfProgressIndicatorContentPosition>();

  readonly positionClass = computed(() => {
    const position = this.position();
    switch (position) {
      case DfProgressIndicatorContentPosition.TOP:
        return 'align-items-start justify-content-center';
      case DfProgressIndicatorContentPosition.BOTTOM:
        return 'align-items-end justify-content-center';
      default:
        return this.DEFAULT_CLASS_POSITION;
    }
  });
  readonly classes = computed(
    () =>
      `df-progressindicator-container d-flex position-absolute start-0 end-0 top-0 bottom-0 ${this.containerClass() || ''} ${this.positionClass()}`
  );
}
