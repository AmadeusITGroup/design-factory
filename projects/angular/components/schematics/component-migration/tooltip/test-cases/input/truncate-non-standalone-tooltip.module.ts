import { NgModule } from '@angular/core';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { TruncateNonStandaloneTooltipComponent } from './truncate-non-standalone-tooltip.component';

@NgModule({
  declarations: [TruncateNonStandaloneTooltipComponent],
  imports: [NgbTooltipModule, DfTooltipTruncateDirective],
  exports: [TruncateNonStandaloneTooltipComponent]
})
export class TruncateNonStandaloneTooltipModule {}
