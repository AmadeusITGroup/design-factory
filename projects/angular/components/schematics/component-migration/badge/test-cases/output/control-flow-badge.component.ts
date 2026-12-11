import { DfBadge } from '@design-factory/angular/badge';
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-control-flow-badge',
  imports: [NgFor, DfBadge],
  template: `
    @if (visible) {
      <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
      <df-badge type="success">If</df-badge>
    } @else {
      <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
      <df-badge type="danger" size="sm">Else</df-badge>
    }
    @for (item of items; track item) {
      <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
      <df-badge type="warning">{{ item }}</df-badge>
    }
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge *ngFor="let item of items" type="neutral">{{ item }}</df-badge>
  `
})
export class ControlFlowBadgeComponent {
  visible = true;
  items = ['a', 'b'];
}
