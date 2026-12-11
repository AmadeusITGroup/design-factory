import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-badge',
  template: `
    <span class="badge" [class.bg-success]="ok">Class binding</span>
    <span class="badge" [ngClass]="{ 'bg-danger': !ok }">ngClass</span>
    <span class="badge" ngClass="bg-success">Static ngClass</span>
    <span class="badge" [class]="classes">Class</span>
    <span class="badge bg-{{ type }}">Interpolated</span>
    <span class="badge bg-info" [class.custom]="ok">Custom binding only</span>
  `
})
export class DynamicBadgeComponent {
  ok = true;
  type = 'info';
  classes = 'bg-info';
}
