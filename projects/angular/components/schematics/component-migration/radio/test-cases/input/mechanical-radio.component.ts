import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-mechanical-radio',
  styles: '.form-check-input { border-color: red; }',
  styleUrl: './mechanical-radio.component.scss',
  template: `
    <form novalidate>
      <fieldset role="radiogroup" aria-labelledby="payment-methods">
        <legend id="payment-methods">Payment method</legend>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="card" value="card" [formField]="paymentField" />
          <label class="form-check-label" for="card">Card</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="cash" value="cash" [formField]="paymentField" />
          <label class="form-check-label" for="cash">Cash</label>
        </div>
      </fieldset>

      <div class="form-check">
        <input class="form-check-input" type="radio" id="delivery-standard" value="standard" [formField]="deliveryField" />
        <label class="form-check-label" for="delivery-standard">Standard delivery</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="delivery-express" value="express" [formField]="deliveryField" />
        <label class="form-check-label" for="delivery-express">Express delivery</label>
      </div>

      <fieldset
        role="radiogroup"
        aria-required="true"
        aria-labelledby="preference-group"
        [class.is-invalid]="preferenceField().invalid() && preferenceField().touched()"
        [attr.aria-describedby]="preferenceField().invalid() && preferenceField().touched() ? 'preference-error' : undefined"
      >
        <legend id="preference-group">Preference</legend>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="preference-a" value="a" [formField]="preferenceField" />
          <label class="form-check-label" for="preference-a">Preference A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="preference-b" value="b" [formField]="preferenceField" disabled />
          <label class="form-check-label" for="preference-b">Preference B</label>
        </div>
      </fieldset>
      <div class="invalid-feedback" id="preference-error">Please choose one preference.</div>
      <button dfButton (click)="reset()">Reset</button>
    </form>
  `,
  imports: [FormField, DfButton]
})
export class MechanicalRadioComponent {
  paymentField = form(signal('card'));
  deliveryField = form(signal('standard'));
  preferenceField = form(signal(''), (path) => required(path));

  reset() {
    this.preferenceField().reset('');
  }
}
