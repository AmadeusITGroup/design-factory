import { DfIconButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projected-icon-button',
  template: `
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfIconButton variant="danger" class="custom-delete-icon" aria-label="Delete"></button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton appearance="outline" class="product-icon bluetooth" href="/icon" aria-label="Bluetooth"></a>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration button.icon-only-accessible-name): [human] Verify this icon-only button has the correct accessible name. Add or adjust aria-label or aria-labelledby if needed. -->
    <button dfIconButton class="custom-close-icon"></button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfIconButton variant="neutral" class="custom-settings-icon" [attr.aria-label]="settingsLabel"></button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfIconButton variant="neutral" class="custom-shortcut-icon" prefixAriaLabelledby="shortcutLabel"></button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration button.projected-icon-only-content): This icon-only button projects content, but dfIconButton ignores projected content. Move icon classes to the host or rebuild the icon logic when the structure is clear. -->
    <button dfIconButton aria-label="Dynamic icon">
      <span [class]="iconClass"></span>
    </button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration button.projected-icon-only-content): This icon-only button projects content, but dfIconButton ignores projected content. Move icon classes to the host or rebuild the icon logic when the structure is clear. -->
    <button dfIconButton aria-label="Complex icon">
      <span class="custom-main-icon"></span>
      <span class="custom-badge-icon"></span>
    </button>
  `,
  imports: [DfIconButton]
})
export class ProjectedIconButtonComponent {
  iconClass = 'custom-dynamic-icon';
  settingsLabel = 'Settings';
}
