import { NgModule } from '@angular/core';
import { DfToastModule } from '@design-factory/design-factory/toast';
const SHARED_DECLARATIONS: never[] = [];

@NgModule({
  declarations: [...SHARED_DECLARATIONS],
  imports: [DfToastModule]
})
export class UnknownScopeToastModule {}
