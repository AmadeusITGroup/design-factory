import { Component, computed, input } from '@angular/core';
import type { PlacementArray } from '@ng-bootstrap/ng-bootstrap';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

const sizes = new Set(['lg', 'sm']);

@Component({
  selector: 'app-legacy-tooltip-basic',
  imports: [NgbTooltip],
  template: `
    <div class="d-flex justify-content-center align-items-center" style="min-height: 250px; min-width: 750px;">
      <button
        type="button"
        class="btn btn-outline-primary"
        [placement]="placement() ?? 'auto'"
        ngbTooltip="Very long tooltip message with several lines."
        [tooltipClass]="tooltipClass()"
      >
        Button
      </button>
    </div>
  `
})
export class LegacyTooltipBasic {
  readonly placement = input<PlacementArray>();
  readonly size = input<string>();
  readonly tooltipClass = computed(() => {
    const size = this.size();
    if (size && sizes.has(size)) {
      return `tooltip-inner-${size}`;
    }
    return '';
  });
}
