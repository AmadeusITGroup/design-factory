import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';

@Component({
  selector: 'app-orphan-i18n-tooltip',
  template: `
    <!-- TODO(df-migration tooltip.orphan-i18n): [human] Legacy tooltip i18n marker had no tooltip binding on this element. Verify whether a tooltip was intended. -->
    <label>Orphan tooltip marker</label>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Valid tooltip" i18n-dfTooltip="@@validTooltip">Valid tooltip</button>
  `,
  imports: [DfTooltip]
})
export class OrphanI18nTooltipComponent {}
