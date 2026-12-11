import { NgModule } from '@angular/core';
import { DfProgressbarModule } from '@design-factory/design-factory/progressbar';
import { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';
import { DfDefaultSpinnerComponent } from './default/default-spinner.component';
import { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
import { DfProgressIndicatorDirective } from './progressindicator.directive';

export { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';
export { DfDefaultSpinnerComponent } from './default/default-spinner.component';
export { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
export { DfProgressIndicatorDirective } from './progressindicator.directive';

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead.
 */
@NgModule({
  imports: [
    DfDefaultSpinnerComponent,
    DfProgressbarModule,
    DfProgressIndicatorBackdropComponent,
    DfProgressIndicatorContainerComponent,
    DfProgressIndicatorDirective
  ],
  exports: [
    DfProgressbarModule,
    DfProgressIndicatorContainerComponent,
    DfProgressIndicatorDirective,
    DfProgressIndicatorBackdropComponent,
    DfDefaultSpinnerComponent
  ]
})
export class DfProgressIndicatorModule {}
