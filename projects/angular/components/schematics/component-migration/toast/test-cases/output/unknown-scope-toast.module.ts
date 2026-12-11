import { NgModule } from '@angular/core';
// TODO(df-migration toast.legacy-module-import): Legacy toast module import remains. Verify whether it is still needed for other legacy components or remove it after toast migration.
import { DfToastModule } from '@design-factory/design-factory/toast';
const SHARED_DECLARATIONS: never[] = [];

@NgModule({
  declarations: [...SHARED_DECLARATIONS],
  imports: [DfToastModule]
})
export class UnknownScopeToastModule {}
