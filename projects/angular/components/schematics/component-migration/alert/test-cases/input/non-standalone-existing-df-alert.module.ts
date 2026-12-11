import { DfAlert } from '@design-factory/angular/alert';
import { NgModule } from '@angular/core';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap/alert';
import { NonStandaloneExistingDfAlertComponent } from './non-standalone-existing-df-alert.component';

@NgModule({
  declarations: [NonStandaloneExistingDfAlertComponent],
  imports: [DfAlert, NgbAlertModule],
  exports: [NonStandaloneExistingDfAlertComponent]
})
export class NonStandaloneExistingDfAlertModule {}
