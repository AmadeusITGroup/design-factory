import { NgModule } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { NonStandaloneTabsetComponent } from './non-standalone-tabset.component';

@NgModule({
  declarations: [NonStandaloneTabsetComponent],
  imports: [NgbNavModule],
  exports: [NonStandaloneTabsetComponent]
})
export class NonStandaloneTabsetModule {}
