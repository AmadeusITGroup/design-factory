import { Component } from '@angular/core';

@Component({
  selector: 'app-lossy-badge',
  template: `
    <span class="badge bg-info-soft">Soft</span>
    <span class="badge df-badge-outline-danger df-badge-sm">Outline</span>
    <span class="badge bg-success df-badge-xl">Extra large</span>
    <span class="badge bg-light">Light</span>
    <span class="badge bg-light-soft">Light soft</span>
    <span class="badge df-badge-outline-light">Light outline</span>
    <span class="badge rounded-pill bg-neutral">Pill</span>
    <span class="badge bg-neutral-soft">
      <span class="fa-light fa-check df-badge-icon text-success"></span>
      Color-mix icon
    </span>
    <span class="badge bg-primary">Unknown color</span>
  `
})
export class LossyBadgeComponent {}
