import { NgModule } from '@angular/core';
import { DfAlertModule } from '@design-factory/design-factory/alert';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap/alert';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [DfAlertModule, NgbAlertModule, NgbModule],
  exports: [DfAlertModule, NgbAlertModule, NgbModule]
})
export class LegacyModuleImportAlertModule {}
