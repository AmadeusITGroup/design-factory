import { NgModule } from '@angular/core';
// TODO(df-migration toast.legacy-module-import): Legacy toast module import remains. Verify whether it is still needed for other legacy components or remove it after toast migration.
import { DfToastModule } from '@design-factory/design-factory/toast';
// TODO(df-migration toast.legacy-module-import): Legacy toast module import remains. Verify whether it is still needed for other legacy components or remove it after toast migration.
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap/toast';

@NgModule({
  imports: [DfToastModule, NgbToastModule],
  exports: [DfToastModule, NgbToastModule]
})
export class LegacyModuleImportToastModule {}
