import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-control-flow-badge',
  imports: [NgFor],
  template: `
    @if (visible) {
      <span class="badge bg-success">If</span>
    } @else {
      <span class="badge bg-danger df-badge-sm">Else</span>
    }
    @for (item of items; track item) {
      <span class="badge bg-warning">{{ item }}</span>
    }
    <span *ngFor="let item of items" class="badge bg-neutral">{{ item }}</span>
  `
})
export class ControlFlowBadgeComponent {
  visible = true;
  items = ['a', 'b'];
}
