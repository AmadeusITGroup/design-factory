import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-legacy-tooltip-tplcontent',
  imports: [NgbTooltip],
  template: `
    <ng-template #tipContent> <strong>Bold</strong> and <em>italic</em> content </ng-template>

    <div class="d-flex p-5 justify-content-center align-items-center" style="min-height: 150px;">
      <button type="button" class="btn btn-outline-primary" [ngbTooltip]="tipContent">Button</button>
    </div>
  `
})
export class LegacyTooltipTplcontent {}
