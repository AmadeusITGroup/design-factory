import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-open-close-delay-tooltip',
  template: `
    <button ngbTooltip="Static delay" openDelay="300" closeDelay="200">Static delays</button>
    <button ngbTooltip="Bound delay" [openDelay]="openDelay" [closeDelay]="closeDelay">Bound delays</button>
    <button ngbTooltip="Only open delay" openDelay="500">Only open</button>
    <button ngbTooltip="Only close delay" [closeDelay]="closeDelay">Only close</button>
    <button ngbTooltip="Mixed delays" [openDelay]="openDelay + 50" closeDelay="0">Mixed</button>
  `,
  imports: [NgbTooltip]
})
export class OpenCloseDelayTooltipComponent {
  openDelay = 300;
  closeDelay = 200;
}
