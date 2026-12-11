import { NgModule } from '@angular/core';
import { NgbPopover, NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';
import { LegacyModulePopoverComponent } from './legacy-module-popover.component';

@NgModule({
  declarations: [LegacyModulePopoverComponent],
  imports: [NgbPopoverModule, NgbPopover],
  exports: [LegacyModulePopoverComponent, NgbPopover]
})
export class LegacyModulePopoverModule {}
