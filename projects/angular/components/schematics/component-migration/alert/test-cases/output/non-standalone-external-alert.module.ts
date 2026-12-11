import { DfAlert } from '@design-factory/angular/alert';
import { NgModule } from '@angular/core';
import { LegacySharedModule } from './non-standalone-external-alert.shared';
import { NonStandaloneExternalAlertComponent } from './non-standalone-external-alert.component';

@NgModule({
  declarations: [NonStandaloneExternalAlertComponent],
  imports: [LegacySharedModule, DfAlert],
  exports: [NonStandaloneExternalAlertComponent]
})
export class NonStandaloneExternalAlertModule {}
