import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-control-flow-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="delivery-mode-group">
      <df-label id="delivery-mode-group">Delivery mode</df-label>
      <df-radio-group [formField]="deliveryModeField">
      @if (expressDeliveryAvailable) {
          <df-radio value="express" id="delivery-mode-express">Express</df-radio>
      } @else {
          <df-radio value="standard" id="delivery-mode-standard">Standard</df-radio>
      }
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group [formField]="channelField">
      <df-radio value="email" id="channel-email">Email</df-radio>
    @for (channel of extraChannels; track channel.id) {
        <df-radio [value]="channel.id">{{ channel.label }}</df-radio>
    }
    </df-radio-group>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="plan-group">
      <df-label id="plan-group">Plan</df-label>
      <df-radio-group [formField]="planField">
      @for (plan of plans; track plan.id) {
        @if (plan.recommended) {
            <df-radio [value]="plan.id">{{ plan.label }} (Recommended)</df-radio>
        } @else {
            <df-radio [value]="plan.id">{{ plan.label }}</df-radio>
        }
      }
      </df-radio-group>
    </df-form-field>
  `,
  imports: [FormField, DfRadio, DfRadioGroup, DfFormField, DfLabel]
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
