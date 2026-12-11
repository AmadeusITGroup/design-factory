import { DfAlert } from '@design-factory/angular/alert';
import { NgModule } from '@angular/core';
import { NonStandaloneExistingDfAlertComponent } from './non-standalone-existing-df-alert.component';

@NgModule({
  declarations: [NonStandaloneExistingDfAlertComponent],
  imports: [DfAlert],
  exports: [NonStandaloneExistingDfAlertComponent]
})
export class NonStandaloneExistingDfAlertModule {}
