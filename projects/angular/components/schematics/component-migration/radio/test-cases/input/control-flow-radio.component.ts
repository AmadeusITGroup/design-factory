import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-control-flow-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="delivery-mode-group">
      <legend id="delivery-mode-group">Delivery mode</legend>
      @if (expressDeliveryAvailable) {
        <div class="form-check">
          <input class="form-check-input" type="radio" id="delivery-mode-express" value="express" [formField]="deliveryModeField" />
          <label class="form-check-label" for="delivery-mode-express">Express</label>
        </div>
      } @else {
        <div class="form-check">
          <input class="form-check-input" type="radio" id="delivery-mode-standard" value="standard" [formField]="deliveryModeField" />
          <label class="form-check-label" for="delivery-mode-standard">Standard</label>
        </div>
      }
    </fieldset>

    <div class="form-check">
      <input class="form-check-input" type="radio" id="channel-email" value="email" [formField]="channelField" />
      <label class="form-check-label" for="channel-email">Email</label>
    </div>
    @for (channel of extraChannels; track channel.id) {
      <div class="form-check">
        <input class="form-check-input" type="radio" [value]="channel.id" [formField]="channelField" />
        <label class="form-check-label">{{ channel.label }}</label>
      </div>
    }

    <fieldset role="radiogroup" aria-labelledby="plan-group">
      <legend id="plan-group">Plan</legend>
      @for (plan of plans; track plan.id) {
        @if (plan.recommended) {
          <div class="form-check">
            <input class="form-check-input" type="radio" [value]="plan.id" [formField]="planField" />
            <label class="form-check-label">{{ plan.label }} (Recommended)</label>
          </div>
        } @else {
          <div class="form-check">
            <input class="form-check-input" type="radio" [value]="plan.id" [formField]="planField" />
            <label class="form-check-label">{{ plan.label }}</label>
          </div>
        }
      }
    </fieldset>
  `,
  imports: [FormField]
})
export class ControlFlowRadioComponent {
  expressDeliveryAvailable = true;
  deliveryModeField = form(signal('standard'));
  channelField = form(signal('email'));
  extraChannels = [{ id: 'sms', label: 'SMS' }, { id: 'push', label: 'Push' }];
  planField = form(signal('basic'));
  plans = [
    { id: 'basic', label: 'Basic', recommended: false },
    { id: 'pro', label: 'Pro', recommended: true }
  ];
}
