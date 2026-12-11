import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { NgModule } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';
import { NonStandalonePopoverComponent } from './non-standalone-popover.component';

@NgModule({
  declarations: [NonStandalonePopoverComponent],
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody],
  exports: [NonStandalonePopoverComponent]
})
export class NonStandalonePopoverModule {}
