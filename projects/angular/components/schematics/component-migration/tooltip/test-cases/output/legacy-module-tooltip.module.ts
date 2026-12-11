import { DfTooltip } from '@design-factory/angular/tooltip';
import { NgModule } from '@angular/core';
// TODO(df-migration tooltip.legacy-import): Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.
import { DfTooltipModule } from '@design-factory/design-factory';
import { LegacyModuleTooltipComponent } from './legacy-module-tooltip.component';

@NgModule({
  declarations: [LegacyModuleTooltipComponent],
  imports: [DfTooltipModule, DfTooltip],
  exports: [LegacyModuleTooltipComponent]
})
export class LegacyModuleTooltipModule {}
