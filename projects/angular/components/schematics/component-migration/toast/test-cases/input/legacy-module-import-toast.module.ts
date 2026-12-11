import { NgModule } from '@angular/core';
import { DfToastModule } from '@design-factory/design-factory/toast';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap/toast';

@NgModule({
  imports: [DfToastModule, NgbToastModule],
  exports: [DfToastModule, NgbToastModule]
})
export class LegacyModuleImportToastModule {}
