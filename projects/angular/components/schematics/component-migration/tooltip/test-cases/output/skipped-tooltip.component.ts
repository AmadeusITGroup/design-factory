import { DfTooltip } from '@design-factory/angular/tooltip';
import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
import { Component } from '@angular/core';
// TODO(df-migration tooltip.legacy-import): Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.
import { DfTooltipModule } from '@design-factory/design-factory/tooltip';
// TODO(df-migration tooltip.legacy-import): Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-skipped-tooltip',
  template: `
    <ng-template #tipContent>Template tooltip</ng-template>
    <!-- TODO(df-migration tooltip.template-content): [human] Template-based tooltip content was not migrated. Convert it to plain tooltip text or a popover manually. -->
    <button [ngbTooltip]="tipContent" openDelay="120" [closeDelay]="0">Template</button>
    <!-- TODO(df-migration tooltip.dynamic-content): Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text. -->
    <button [dfTooltip]="{ title: 'Rich tooltip' }">Rich</button>
    <!-- TODO(df-migration tooltip.manual-trigger): [human] Manual tooltip trigger control was not migrated. Replace the interaction manually if still needed. -->
    <!-- TODO(df-migration tooltip.template-reference): [human] Template references to ngbTooltip were not migrated because the new tooltip has no equivalent export. -->
    <button
      ngbTooltip="Manual tooltip"
      i18n-ngbTooltip="@@manualTooltip"
      triggers="manual"
      #tooltip="ngbTooltip"
      (click)="tooltip.open()"
    >
      Manual
    </button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.custom-triggers): [human] Custom tooltip triggers are not supported by the new tooltip API. Verify the interaction manually. -->
    <!-- TODO(df-migration tooltip.auto-close): [human] Tooltip autoClose behavior was not migrated. Verify the old click behavior manually. -->
    <button dfTooltip="Click tooltip">Click</button>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <button dfOverflowTooltip="Truncated tooltip">Truncated</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.custom-class): [human] The legacy tooltipClass attribute is not supported by the new tooltip API. Verify the visual intent manually. -->
    <button dfTooltip="Dynamic class tooltip">Dynamic class</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.custom-class): [human] The legacy tooltipClass attribute is not supported by the new tooltip API. Verify the visual intent manually. -->
    <button dfTooltip="Static custom tooltip">Static custom</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.custom-triggers): [human] Custom tooltip triggers are not supported by the new tooltip API. Verify the interaction manually. -->
    <button dfTooltip="Hover tooltip">Hover</button>
    <!-- TODO(df-migration tooltip.dynamic-content): Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text. -->
    <!-- TODO(df-migration tooltip.custom-class): [human] The legacy tooltipClass attribute is not supported by the new tooltip API. Verify the visual intent manually. -->
    <!-- TODO(df-migration tooltip.custom-triggers): [human] Custom tooltip triggers are not supported by the new tooltip API. Verify the interaction manually. -->
    <button
      [dfTooltip]="comparisonMatrixIconButtonTooltip"
    >
      Add to comparison
    </button>
    <!-- TODO(df-migration tooltip.overflow): dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content. -->
    <!-- TODO(df-migration tooltip.dynamic-content): Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text. -->
    <!-- TODO(df-migration tooltip.custom-class): [human] The legacy tooltipClass attribute is not supported by the new tooltip API. Verify the visual intent manually. -->
    <span [dfOverflowTooltip]="getFareFamily(reco)">
      Fare family
    </span>
  `,
  imports: [NgbTooltip, DfTooltipModule, DfTooltip, DfOverflowTooltip]
})
export class SkippedTooltipComponent {
  tooltipClass = 'tooltip-inner-sm';
  comparisonMatrixIconButtonTooltip = 'Compare';
  reco = {};

  getFareFamily(_: unknown) {
    return 'Economy';
  }
}
