import { Component } from '@angular/core';

const SHARED_IMPORTS = [];

@Component({
  selector: 'app-indirect-imports-badge',
  template: `
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <df-tag-button aria-label="Select" (click)="select()">Select</df-tag-button>
  `,
  // TODO(df-migration badge.indirect-component-imports): Component imports use an indirect value. Add DfBadge, DfTag or DfTagButton as needed after verifying that imports value.
  imports: SHARED_IMPORTS
})
export class IndirectImportsBadgeComponent {
  select() {}
}
