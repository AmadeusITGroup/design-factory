import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-generalized-bindings-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="multi-arg-group">
      <df-label id="multi-arg-group">Multi-argument call</df-label>
      <df-radio-group [value]="selectedSeat" (valueChange)="selectSeat(&quot;cabin-1&quot;, $event)">
        <df-radio value="A" id="multi-arg-a">Seat A</df-radio>
        <df-radio value="B" id="multi-arg-b">Seat B</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="member-chain-group">
      <df-label id="member-chain-group">Member chain</df-label>
      <df-radio-group [(value)]="preferences.notifications">
        <df-radio value="email" id="member-chain-a">Email</df-radio>
        <df-radio value="sms" id="member-chain-b">SMS</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="ternary-group">
      <df-label id="ternary-group">Ternary expression</df-label>
      <df-radio-group [value]="selectedTier" (valueChange)="setTier(isPromoActive ? $event : fallbackTier)">
        <df-radio value="gold" id="ternary-a">Gold</df-radio>
        <df-radio value="silver" id="ternary-b">Silver</df-radio>
      </df-radio-group>
    </df-form-field>
  `,
  imports: [FormsModule, DfRadio, DfRadioGroup, DfFormField, DfLabel]
})
export class GeneralizedBindingsRadioComponent {
  selectedSeat = 'A';
  preferences = { notifications: 'email' };
  selectedTier = 'gold';
  isPromoActive = true;
  fallbackTier = 'bronze';

  selectSeat(_cabin: string, seat: string) {
    this.selectedSeat = seat;
  }

  setTier(tier: string) {
    this.selectedTier = tier;
  }
}
