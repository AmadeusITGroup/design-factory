import { Component } from '@angular/core';
import { DfTooltipModule, DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-skipped-tooltip',
  template: `
    <ng-template #tipContent>Template tooltip</ng-template>
    <button [ngbTooltip]="tipContent" openDelay="120" [closeDelay]="0">Template</button>
    <button [ngbTooltip]="{ title: 'Rich tooltip' }">Rich</button>
    <button
      ngbTooltip="Manual tooltip"
      i18n-ngbTooltip="@@manualTooltip"
      triggers="manual"
      #tooltip="ngbTooltip"
      (click)="tooltip.open()"
    >
      Manual
    </button>
    <button ngbTooltip="Click tooltip" triggers="click" [autoClose]="true">Click</button>
    <button ngbTooltip="Truncated tooltip" dfTooltipTruncate>Truncated</button>
    <button ngbTooltip="Dynamic class tooltip" [tooltipClass]="tooltipClass">Dynamic class</button>
    <button ngbTooltip="Static custom tooltip" tooltipClass="my-custom-class">Static custom</button>
    <button ngbTooltip="Hover tooltip" triggers="hover">Hover</button>
    <button
      [ngbTooltip]="comparisonMatrixIconButtonTooltip"
      container="body"
      tooltipClass="design-factory-v2"
      triggers="hover focus:blur click"
    >
      Add to comparison
    </button>
    <span [ngbTooltip]="getFareFamily(reco)" container="body" tooltipClass="design-factory-v2" dfTooltipTruncate>
      Fare family
    </span>
  `,
  imports: [NgbTooltip, DfTooltipModule, DfTooltipModule, DfTooltipTruncateDirective]
})
export class SkippedTooltipComponent {
  tooltipClass = 'tooltip-inner-sm';
  comparisonMatrixIconButtonTooltip = 'Compare';
  reco = {};

  getFareFamily(_: unknown) {
    return 'Economy';
  }
}
