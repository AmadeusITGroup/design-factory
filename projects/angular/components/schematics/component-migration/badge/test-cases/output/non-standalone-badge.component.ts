import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-badge',
  template: `
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="success">Success</df-badge>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <df-tag aria-label="Paris" (closeRequested)="remove()">Paris</df-tag>
  `,
  standalone: false
})
export class NonStandaloneBadgeComponent {
  remove() {}
}
