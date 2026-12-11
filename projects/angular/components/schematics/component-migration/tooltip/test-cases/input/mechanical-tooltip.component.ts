import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-mechanical-tooltip',
  styles: '.tooltip-inner { max-width: 20rem; }',
  styleUrl: './mechanical-tooltip.component.scss',
  template: `
    <button ngbTooltip="Plain tooltip" i18n-ngbTooltip="@@plainTooltip">Plain</button>
    <button [ngbTooltip]="tooltipText" placement="top auto">Bound</button>
    <button [ngbTooltip]="'Literal bound tooltip'">Literal bound</button>
    <button ngbTooltip="Left tooltip" placement="left auto">Left</button>
    <button ngbTooltip="Right tooltip" placement="right">Right</button>
    <button ngbTooltip="Auto tooltip" placement="auto">Auto</button>
    <button ngbTooltip="Dynamic placement" [placement]="tooltipPlacement">Dynamic placement</button>
    <button ngbTooltip="Small tooltip" tooltipClass="tooltip-inner-sm">Small</button>
    <button ngbTooltip="Large tooltip" tooltipClass="tooltip-inner-lg">Large</button>
    <button ngbTooltip="Disabled tooltip" [disableTooltip]="disabled">Disabled</button>
    <button ngbTooltip="Body tooltip" container="body">Body</button>
    <button [ngbTooltip]="reason$ | async">Async</button>
    <button ngbTooltip="{{ interpolated }}" i18n-ngbTooltip="@@interpolatedTooltip">Interpolated</button>
  `,
  imports: [NgbTooltip]
})
export class MechanicalTooltipComponent {
  tooltipText = 'Bound tooltip';
  reason$ = new Observable<string | null>();
  interpolated = 'Interpolated tooltip';
  disabled = false;
  tooltipPlacement = 'top';
}
