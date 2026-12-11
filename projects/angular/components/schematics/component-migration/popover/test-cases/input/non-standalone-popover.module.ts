import { NgModule } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';
import { NonStandalonePopoverComponent } from './non-standalone-popover.component';

@NgModule({
  declarations: [NonStandalonePopoverComponent],
  imports: [NgbPopoverModule],
  exports: [NonStandalonePopoverComponent]
})
export class NonStandalonePopoverModule {}
