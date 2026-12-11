import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  imports: [DfCheckbox, DfFormField],
  template: `
    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="terms" [checked]="acceptedTerms" (checkedChange)="acceptedTerms = $event">Accept terms</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="newsletter" [checked]="newsletterOptIn">Newsletter</df-checkbox>
</df-form-field>
  `
})
export class NgModelCheckboxComponent {
  acceptedTerms = false;
  readonly newsletterOptIn = false;
}
