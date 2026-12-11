import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-flag-button',
  template: `
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton appearance="outline" transparent>Transparent outline</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton mirror>Mirror solid</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton appearance="text" mirror transparent>Mirror text</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfIconButton variant="danger" class="fa-light fa-trash" aria-label="Delete"></button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfIconButton appearance="outline" mirror class="icon-df-bluetooth" aria-label="Bluetooth"></button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfButton appearance="outline" href="/">Primary outline link</a>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton appearance="outline" class="icon-df-bluetooth" href="/icon" aria-label="Bluetooth"></a>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton variant="neutral" appearance="text" size="sm" class="fa-brands fa-x-twitter" href="https://twitter.com/AmadeusITGroup" aria-label="X"></a>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton variant="neutral" appearance="text" class="fa-solid fa-link" href="https://example.com/default" aria-label="Default size"></a>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton variant="neutral" appearance="text" size="lg" class="fa-solid fa-link" href="https://example.com/large" aria-label="Large size"></a>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton variant="neutral" appearance="text" class="fa-solid fa-link" href="https://example.com/conflict" aria-label="Conflicting size"></a>
  `,
  imports: [DfButton, DfIconButton]
})
export class FlagButtonComponent {}
