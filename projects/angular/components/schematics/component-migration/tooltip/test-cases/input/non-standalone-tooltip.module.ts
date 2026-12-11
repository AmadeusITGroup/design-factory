import { NgModule } from '@angular/core';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { NonStandaloneTooltipComponent } from './non-standalone-tooltip.component';

@NgModule({
  declarations: [NonStandaloneTooltipComponent],
  imports: [NgbTooltipModule],
  exports: [NonStandaloneTooltipComponent]
})
export class NonStandaloneTooltipModule {}
