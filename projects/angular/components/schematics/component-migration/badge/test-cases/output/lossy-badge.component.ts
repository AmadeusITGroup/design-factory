import { DfBadge } from '@design-factory/angular/badge';
import { Component } from '@angular/core';

@Component({
  selector: 'app-lossy-badge',
  template: `
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] df-badge has no soft or outline appearance, so this badge is now solid. Review the visual change, or use df-tag for a soft or outline label. -->
    <df-badge>Soft</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] df-badge has no soft or outline appearance, so this badge is now solid. Review the visual change, or use df-tag for a soft or outline label. -->
    <df-badge type="danger" size="sm">Outline</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.size-changed): [human] The legacy badge size is not supported and was mapped to the closest size. Review the visual change. -->
    <df-badge type="success" size="lg">Extra large</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.light-color): [human] The legacy light color is not supported and was mapped to type="neutral". Use type="white" on dark surfaces. -->
    <df-badge type="neutral">Light</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] df-badge has no soft or outline appearance, so this badge is now solid. Review the visual change, or use df-tag for a soft or outline label. -->
    <!-- TODO(df-migration badge.light-color): [human] The legacy light color is not supported and was mapped to type="neutral". Use type="white" on dark surfaces. -->
    <df-badge type="neutral">Light soft</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] df-badge has no soft or outline appearance, so this badge is now solid. Review the visual change, or use df-tag for a soft or outline label. -->
    <!-- TODO(df-migration badge.light-color): [human] The legacy light color is not supported and was mapped to type="neutral". Use type="white" on dark surfaces. -->
    <df-badge type="neutral">Light outline</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.rounded-pill): [human] The rounded-pill shape is not supported and the class was removed. Review the visual change. -->
    <df-badge type="neutral">Pill</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] df-badge has no soft or outline appearance, so this badge is now solid. Review the visual change, or use df-tag for a soft or outline label. -->
    <!-- TODO(df-migration badge.icon-color): [human] Color-mix icon colors are not supported. Review the text-* class kept on the icon. -->
    <df-badge type="neutral">
      <span class="fa-light fa-check text-success"></span>
      Color-mix icon
    </df-badge>
    <!-- TODO(df-migration badge.unsupported-color): This badge color is not supported by df-badge, df-tag or df-tag-button. Choose a supported type and migrate manually. -->
    <span class="badge bg-primary">Unknown color</span>
  `,
  imports: [DfBadge]
})
export class LossyBadgeComponent {}
