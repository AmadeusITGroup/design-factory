import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';

@Component({
  selector: 'app-animation-tooltip',
  template: `
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Animated tooltip" [dfTooltipAnimated]="false">No animation</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Dynamic animation tooltip" [dfTooltipAnimated]="animated">Dynamic animation</button>
  `,
  imports: [DfTooltip]
})
export class AnimationTooltipComponent {
  animated = true;
}
