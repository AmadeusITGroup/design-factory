import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-variant-button',
  template: `
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton appearance="outline">Primary outline</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton appearance="text">Primary text</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton variant="danger">Danger solid</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton variant="danger" appearance="outline">Danger outline</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton variant="danger" appearance="text">Danger text</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton variant="neutral">Neutral solid</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton variant="neutral" appearance="outline">Neutral outline</button>
  `,
  imports: [DfButton]
})
export class VariantButtonComponent {}
