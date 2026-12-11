import { NgModule } from '@angular/core';
// TODO(df-migration alert.legacy-module-import): Legacy alert module import remains. Verify whether it is still needed for other legacy components or remove it after alert migration.
import { DfAlertModule } from '@design-factory/design-factory/alert';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap/alert';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [DfAlertModule, NgbAlertModule, NgbModule],
  exports: [DfAlertModule, NgbAlertModule, NgbModule]
})
export class LegacyModuleImportAlertModule {}
