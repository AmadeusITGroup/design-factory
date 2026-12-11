import { NgModule } from '@angular/core';
import { DfTooltipModule } from '@design-factory/design-factory';
import { LegacyModuleTooltipComponent } from './legacy-module-tooltip.component';

@NgModule({
  declarations: [LegacyModuleTooltipComponent],
  imports: [DfTooltipModule],
  exports: [LegacyModuleTooltipComponent]
})
export class LegacyModuleTooltipModule {}
