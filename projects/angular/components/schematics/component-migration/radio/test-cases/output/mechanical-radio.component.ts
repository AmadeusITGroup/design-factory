import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-mechanical-radio',
  styles: '/* TODO(df-migration radio.style): [human] Legacy radio selector uses .form-check-input. Review the style mapping in .df-migration/radio/guide.md. */ .form-check-input { border-color: red; }',
  styleUrl: './mechanical-radio.component.scss',
  template: `
    <form novalidate>
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <df-form-field aria-labelledby="payment-methods">
        <df-label id="payment-methods">Payment method</df-label>
        <df-radio-group [formField]="paymentField">
          <df-radio value="card" id="card">Card</df-radio>
          <df-radio value="cash" id="cash">Cash</df-radio>
        </df-radio-group>
      </df-form-field>

      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
      <df-radio-group [formField]="deliveryField">
        <df-radio value="standard" id="delivery-standard">Standard delivery</df-radio>
        <df-radio value="express" id="delivery-express">Express delivery</df-radio>
      </df-radio-group>

      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <df-form-field
        aria-required="true"
        aria-labelledby="preference-group"
        [class.is-invalid]="preferenceField().invalid() && preferenceField().touched()"
        [attr.aria-describedby]="preferenceField().invalid() && preferenceField().touched() ? 'preference-error' : undefined"
      >
        <df-label id="preference-group">Preference</df-label>
        <df-radio-group [formField]="preferenceField">
          <df-radio value="a" id="preference-a">Preference A</df-radio>
          <df-radio value="b" id="preference-b" disabled>Preference B</df-radio>
        </df-radio-group>
      </df-form-field>
      <df-error id="preference-error" on="required">Please choose one preference.</df-error>
      <button dfButton (click)="reset()">Reset</button>
    </form>
  `,
  imports: [FormField, DfButton, DfRadio, DfRadioGroup, DfError, DfFormField, DfLabel]
})
export class MechanicalRadioComponent {
  paymentField = form(signal('card'));
  deliveryField = form(signal('standard'));
  preferenceField = form(signal(''), (path) => required(path));

  reset() {
    this.preferenceField().reset('');
  }
}
