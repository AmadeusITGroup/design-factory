import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-default-button',
  styles: '/* TODO(df-migration button.style): [human] Legacy button selector uses .btn-primary. Review the style mapping in .df-migration/button/guide.md. */ .btn-primary:hover { filter: brightness(0.9); }',
  styleUrl: './default-button.component.scss',
  template: `
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton class="my-action w-100">Primary solid</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton type="submit">Submit button</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton size="sm">Small</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton size="lg">Large</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton class="custom" [class.text-success]="active">Dynamic</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration button.dynamic-class): Dynamic button classes were not migrated. Check whether they still target legacy button classes. -->
    <button dfButton class="custom-action {{ extraClasses }}">Dynamic class interpolation</button>
    <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration button.dynamic-class): Dynamic button classes were not migrated. Check whether they still target legacy button classes. -->
    <!-- TODO(df-migration button.dynamic-legacy-class): Dynamic legacy button class binding was not migrated. Convert it to button input logic. -->
    <button dfButton class="custom-action" [class.btn-lg]="large">Dynamic size overlay</button>
  `,
  imports: [DfButton]
})
export class DefaultButtonComponent {
  active = true;
  extraClasses = '';
  large = true;
}
