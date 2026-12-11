import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-mechanical-tooltip',
  styles: '/* TODO(df-migration tooltip.style): [human] Legacy tooltip selector uses .tooltip-inner. Review the style mapping in .df-migration/tooltip/guide.md. */ .tooltip-inner { max-width: 20rem; }',
  styleUrl: './mechanical-tooltip.component.scss',
  template: `
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Plain tooltip" i18n-dfTooltip="@@plainTooltip">Plain</button>
    <!-- TODO(df-migration tooltip.dynamic-content): Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text. -->
    <button [dfTooltip]="tooltipText" dfTooltipPlacement="top auto">Bound</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfTooltip]="'Literal bound tooltip'">Literal bound</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Left tooltip" dfTooltipPlacement="start auto">Left</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Right tooltip" dfTooltipPlacement="end">Right</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Auto tooltip" dfTooltipPlacement="auto">Auto</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration tooltip.dynamic-placement): Dynamic tooltip placement was migrated. Verify it only returns supported dfTooltipPlacement values. -->
    <button dfTooltip="Dynamic placement" [dfTooltipPlacement]="tooltipPlacement">Dynamic placement</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Small tooltip" dfTooltipSize="sm">Small</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Large tooltip" dfTooltipSize="lg">Large</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Disabled tooltip" [dfTooltipDisabled]="disabled">Disabled</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Body tooltip">Body</button>
    <!-- TODO(df-migration tooltip.dynamic-content): Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text. -->
    <button [dfTooltip]="reason$ | async">Async</button>
    <!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="{{ interpolated }}" i18n-dfTooltip="@@interpolatedTooltip">Interpolated</button>
  `,
  imports: [DfTooltip]
})
export class MechanicalTooltipComponent {
  tooltipText = 'Bound tooltip';
  reason$ = new Observable<string | null>();
  interpolated = 'Interpolated tooltip';
  disabled = false;
  tooltipPlacement = 'top';
}
