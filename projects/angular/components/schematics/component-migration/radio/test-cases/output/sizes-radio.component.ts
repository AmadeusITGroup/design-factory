import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-sizes-radio',
  template: `
    <form class="form-sm">
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <df-form-field aria-labelledby="small-group" size="sm">
        <df-label id="small-group">Small</df-label>
        <df-radio-group [formField]="smallField">
          <df-radio value="a" id="small-a">Option A</df-radio>
          <df-radio value="b" id="small-b">Option B</df-radio>
        </df-radio-group>
      </df-form-field>
    </form>

    <form class="form-lg">
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <df-form-field aria-labelledby="large-group" size="lg">
        <df-label id="large-group">Large</df-label>
        <df-radio-group [formField]="largeField">
          <df-radio value="a" id="large-a">Option A</df-radio>
          <df-radio value="b" id="large-b">Option B</df-radio>
        </df-radio-group>
      </df-form-field>
    </form>
  `,
  imports: [FormField, DfRadio, DfRadioGroup, DfFormField, DfLabel]
})
export class SizesRadioComponent {
  smallField = form(signal('a'));
  largeField = form(signal('b'));
}
