import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';

@Component({
  selector: 'app-open-close-delay-tooltip',
  template: `
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.open-close-delay): [human] openDelay / closeDelay are not supported by the new tooltip API. Verify the delay behavior manually. -->
    <button dfTooltip="Static delay">Static delays</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.open-close-delay): [human] openDelay / closeDelay are not supported by the new tooltip API. Verify the delay behavior manually. -->
    <button dfTooltip="Bound delay">Bound delays</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.open-close-delay): [human] openDelay / closeDelay are not supported by the new tooltip API. Verify the delay behavior manually. -->
    <button dfTooltip="Only open delay">Only open</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.open-close-delay): [human] openDelay / closeDelay are not supported by the new tooltip API. Verify the delay behavior manually. -->
    <button dfTooltip="Only close delay">Only close</button>
  `,
  imports: [DfTooltip]
})
export class OpenCloseDelayTooltipComponent {
  openDelay = 300;
  closeDelay = 200;
}
