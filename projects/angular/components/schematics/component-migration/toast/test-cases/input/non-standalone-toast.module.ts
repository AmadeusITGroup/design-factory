import { NgModule } from '@angular/core';
import { DfToastModule, DfTooltipModule } from '@design-factory/design-factory';
import { NonStandaloneToastComponent } from './non-standalone-toast.component';

@NgModule({
  declarations: [NonStandaloneToastComponent],
  imports: [DfToastModule, DfTooltipModule],
  exports: [NonStandaloneToastComponent]
})
export class NonStandaloneToastModule {}
