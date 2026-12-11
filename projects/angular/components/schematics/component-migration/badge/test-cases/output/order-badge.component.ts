import { DfBadge } from '@design-factory/angular/badge';
import { DfTagButton } from '@design-factory/angular/tag';
import { Component } from '@angular/core';

@Component({
  selector: 'app-order-badge',
  template: `
    <button type="button" class="btn btn-primary" (click)="openInbox()">
      Inbox 
<!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
<df-badge type="danger" size="sm">3</df-badge>
    </button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <df-tag-button aria-label="Filter" (click)="filter()">Filter</df-tag-button>
    <!-- TODO(df-migration badge.native-interactive-host): The badge is also a button (btn class or dfButton/dfIconButton), handled by migrate-button. df-tag-button has no link, form or button variant semantics: keep the host without badge classes (with a df-badge inside if needed), or move the action to a df-tag-button (click) handler. -->
    <button type="button" class="btn btn-outline-primary badge bg-success" (click)="select()">Selected</button>
  `,
  imports: [DfBadge, DfTagButton]
})
export class OrderBadgeComponent {
  openInbox() {}
  filter() {}
  select() {}
}
