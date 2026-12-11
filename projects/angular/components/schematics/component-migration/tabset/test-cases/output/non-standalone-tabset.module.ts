import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { NgModule } from '@angular/core';
import { NonStandaloneTabsetComponent } from './non-standalone-tabset.component';

@NgModule({
  declarations: [NonStandaloneTabsetComponent],
  imports: [DfTab, DfTabContent, DfTabSet],
  exports: [NonStandaloneTabsetComponent]
})
export class NonStandaloneTabsetModule {}
