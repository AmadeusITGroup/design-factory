import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-legacy-tooltip-interactions',
  imports: [NgbTooltip],
  template: `<div class="d-flex justify-content-center align-items-center" style="min-height: 250px; min-width: 750px;">
    <button type="button" class="btn btn-outline-primary me-3">Before</button>
    <button type="button" class="btn btn-outline-primary" ngbTooltip="Tooltip">Button</button>
  </div>`
})
export class LegacyTooltipInteractions {}
