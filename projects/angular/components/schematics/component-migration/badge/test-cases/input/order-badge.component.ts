import { Component } from '@angular/core';

@Component({
  selector: 'app-order-badge',
  template: `
    <button type="button" class="btn btn-primary" (click)="openInbox()">
      Inbox <span class="badge bg-danger df-badge-sm">3</span>
    </button>
    <span class="badge bg-info" role="button" tabindex="0" aria-label="Filter" (click)="filter()">Filter</span>
    <button type="button" class="btn btn-outline-primary badge bg-success" (click)="select()">Selected</button>
  `
})
export class OrderBadgeComponent {
  openInbox() {}
  filter() {}
  select() {}
}
