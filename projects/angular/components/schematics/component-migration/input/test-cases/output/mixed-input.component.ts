import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfInput } from '@design-factory/angular/input';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'app-mixed-input',
  imports: [FormsModule, DfInput, DfLabel, DfFormField],
  template: `
    <df-form-field>
      <df-label>Already migrated</df-label>
      <input dfInput [(ngModel)]="text" />
    </df-form-field>
    <df-form-field>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="mb-3">Partial migration</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input [id]="partialId" [(ngModel)]="text"  dfInput/>
    </df-form-field>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="existing-input">Existing input</df-label>
    <input dfInput id="existing-input" />
  `
})
export class MixedInputComponent {
  partialId = 'partial';
  text = '';
}
