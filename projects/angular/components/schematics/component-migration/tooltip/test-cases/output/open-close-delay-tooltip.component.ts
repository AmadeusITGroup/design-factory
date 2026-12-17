import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';

@Component({
  selector: 'app-open-close-delay-tooltip',
  template: `
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Static delay" dfTooltipOpenDelay="300" dfTooltipCloseDelay="200">Static delays</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Bound delay" [dfTooltipOpenDelay]="openDelay" [dfTooltipCloseDelay]="closeDelay">Bound delays</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Only open delay" dfTooltipOpenDelay="500">Only open</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Only close delay" [dfTooltipCloseDelay]="closeDelay">Only close</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Mixed delays" [dfTooltipOpenDelay]="openDelay + 50" dfTooltipCloseDelay="0">Mixed</button>
  `,
  imports: [DfTooltip]
})
export class OpenCloseDelayTooltipComponent {
  openDelay = 300;
  closeDelay = 200;
}
