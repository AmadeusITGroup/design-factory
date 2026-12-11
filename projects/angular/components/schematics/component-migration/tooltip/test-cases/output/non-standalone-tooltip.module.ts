import { DfTooltip } from '@design-factory/angular/tooltip';
import { NgModule } from '@angular/core';
// TODO(df-migration tooltip.legacy-import): Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { NonStandaloneTooltipComponent } from './non-standalone-tooltip.component';

@NgModule({
  declarations: [NonStandaloneTooltipComponent],
  imports: [NgbTooltipModule, DfTooltip],
  exports: [NonStandaloneTooltipComponent]
})
export class NonStandaloneTooltipModule {}
