import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
import { NgModule } from '@angular/core';
// TODO(df-migration tooltip.legacy-import): Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { TruncateNonStandaloneTooltipComponent } from './truncate-non-standalone-tooltip.component';

@NgModule({
  declarations: [TruncateNonStandaloneTooltipComponent],
  imports: [NgbTooltipModule, DfOverflowTooltip],
  exports: [TruncateNonStandaloneTooltipComponent]
})
export class TruncateNonStandaloneTooltipModule {}
