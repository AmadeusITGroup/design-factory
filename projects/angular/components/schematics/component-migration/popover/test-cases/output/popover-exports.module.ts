import { DfPopover } from '@design-factory/angular/popover';
import { NgModule } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@NgModule({
  imports: [NgbPopoverModule, DfPopover],
  // TODO(df-migration popover.legacy-import): NgbPopover export was replaced by DfPopover. Modules importing this one may also need DfPopoverAnchor, DfPopoverBody, DfPopoverHeader or DfTooltip.
  exports: [DfPopover]
})
export class PopoverExportsModule {}
