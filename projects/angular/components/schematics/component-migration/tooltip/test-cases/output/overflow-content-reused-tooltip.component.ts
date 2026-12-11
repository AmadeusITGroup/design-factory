import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-overflow-content-reused-tooltip',
  template: `
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span dfOverflowTooltip>Fare family</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span dfOverflowTooltip>{{ fareFamily + ' -   ' + fareCode }}</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span dfOverflowTooltip>{{ fareFamily }}</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span dfOverflowTooltip>
      {{ fareFamily }}  -
      {{ fareCode }}
    </span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span dfOverflowTooltip>{{  "abc" | uppercase }}</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span i18n dfOverflowTooltip>Fare family</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <span dfOverflowTooltip="Fare family" i18n-dfOverflowTooltip="@@mismatchedFareFamily">Fare family</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <span dfOverflowTooltip="Truncated tooltip">Truncated</span>
  `,
  imports: [DfOverflowTooltip, UpperCasePipe]
})
export class OverflowContentReusedTooltipComponent {
  fareFamily = 'Economy';
  fareCode = 'ECO';
}
