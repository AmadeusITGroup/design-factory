import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
import { Component } from '@angular/core';

@Component({
  selector: 'app-truncate-standalone-tooltip',
  template: `<!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <button dfOverflowTooltip="Truncated tooltip">Truncated</button>`,
  imports: [DfOverflowTooltip]
})
export class TruncateStandaloneTooltipComponent {}
