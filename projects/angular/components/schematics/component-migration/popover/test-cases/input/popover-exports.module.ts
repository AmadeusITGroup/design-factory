import { NgModule } from '@angular/core';
import { NgbPopover, NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@NgModule({
  imports: [NgbPopoverModule],
  exports: [NgbPopover]
})
export class PopoverExportsModule {}
