import { DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { NgModule } from '@angular/core';
import { NonStandaloneModalComponent } from './non-standalone-modal.component';

@NgModule({
  declarations: [NonStandaloneModalComponent],
  imports: [DfModalActions, DfModalBody, DfModalClose, DfModalHeader]
})
export class NonStandaloneModalModule {}
