import { DfToast, DfToastAction } from '@design-factory/angular/toast';
import { NgModule } from '@angular/core';
import { DfTooltipModule } from '@design-factory/design-factory';
import { NonStandaloneToastComponent } from './non-standalone-toast.component';

@NgModule({
  declarations: [NonStandaloneToastComponent],
  imports: [DfToast, DfToastAction, DfTooltipModule],
  exports: [NonStandaloneToastComponent]
})
export class NonStandaloneToastModule {}
