import { Directive, effect, ElementRef, inject, input, untracked } from '@angular/core';
import { DfProgressIndicatorService, DfProgressIndicatorContent } from './progressindicator.service';
import { DfProgressIndicatorOptions } from './progressindicator-config';
import { DfProgressIndicatorRef } from './progressindicator-ref';

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead.
 */
@Directive({
  selector: '[dfProgressIndicator]'
})
export class DfProgressIndicatorDirective {
  readonly dfProgressIndicator = input.required<boolean>();
  readonly dfProgressIndicatorConfig = input<{
    content?: DfProgressIndicatorContent<unknown>;
    options: DfProgressIndicatorOptions;
  }>();

  private readonly elementRef = inject(ElementRef);
  private readonly progressService = inject(DfProgressIndicatorService);
  private progressIndicatorRef: DfProgressIndicatorRef | undefined;

  constructor() {
    effect(() => {
      if (this.dfProgressIndicator()) {
        untracked(() => {
          const config: DfProgressIndicatorOptions = {
            ...this.dfProgressIndicatorConfig()?.options,
            container: this.elementRef.nativeElement
          };
          this.progressIndicatorRef = this.progressService.open(this.dfProgressIndicatorConfig()?.content, config);
        });
      } else if (this.progressIndicatorRef) {
        this.progressService.close(this.progressIndicatorRef);
      }
    });
  }
}
