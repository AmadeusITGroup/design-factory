import { ComponentRef, EmbeddedViewRef } from '@angular/core';
import { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
import { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';

/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export class DfProgressIndicatorRef {
  constructor(
    public containerRef: ComponentRef<DfProgressIndicatorContainerComponent>,
    public contentRef: ComponentRef<unknown> | EmbeddedViewRef<unknown>,
    public backdropRef?: ComponentRef<DfProgressIndicatorBackdropComponent>
  ) {}
}
