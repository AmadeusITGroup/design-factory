import { NgModule } from '@angular/core';
import { DfMediaModule } from '@design-factory/design-factory/media';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap/accordion';

@NgModule({
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfMediaModule, NgbAccordionModule],
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  exports: [DfMediaModule, NgbAccordionModule]
})
export class DfFooterModule {}
