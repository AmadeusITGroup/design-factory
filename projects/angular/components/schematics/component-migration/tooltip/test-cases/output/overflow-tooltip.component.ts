import { DfTooltip } from '@design-factory/angular/tooltip';
import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
import { Component } from '@angular/core';

@Component({
  selector: 'app-overflow-tooltip',
  template: `
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <span dfOverflowTooltip="Overflowing text" i18n-dfOverflowTooltip="@@overflowText">Overflowing text</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.dynamic-content): Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text. -->
    <span [dfOverflowTooltip]="dynamicOverflowText" dfOverflowTooltipPlacement="start auto">Dynamic overflow</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <span dfOverflowTooltipSize="sm" dfOverflowTooltip>Small overflow</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <!-- TODO(df-migration tooltip.open-close-delay): [human] dfOverflowTooltip has no delay inputs. Review the removed delays and use provideDfTooltipConfig if needed. -->
    <span [dfOverflowTooltipAnimated]="false" dfOverflowTooltip>Animated overflow</span>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.overflow-content-reused): The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text. -->
    <!-- TODO(df-migration tooltip.overflow-disabled): [human] Legacy disableTooltip is not supported by dfOverflowTooltip and was removed. It was likely already a no-op with dfTooltipTruncate, so removal should be safe; verify only if it was intended to control more than overflow-only visibility. -->
    <span dfOverflowTooltip>Disabled overflow</span>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Plain tooltip alongside overflow">Plain</button>
  `,
  imports: [DfTooltip, DfOverflowTooltip]
})
export class OverflowTooltipComponent {
  dynamicOverflowText = 'Dynamic overflow text';
  disabled = false;
}
