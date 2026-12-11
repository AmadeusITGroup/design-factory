import { NgModule } from '@angular/core';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { NonStandaloneModalComponent } from './non-standalone-modal.component';

@NgModule({
  declarations: [NonStandaloneModalComponent],
  imports: [NgbModalModule]
})
export class NonStandaloneModalModule {}
