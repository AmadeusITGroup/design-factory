import { NgModule } from '@angular/core';
import { NgbPopoverModule, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import { DfPopoverConfig } from './config/popover.config';

/**
 * @deprecated The DfPopoverModule module was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/popover|new popover} from `@design-factory/angular/popover` instead.
 */
@NgModule({
  exports: [NgbPopoverModule],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }]
})
export class DfPopoverModule {}
