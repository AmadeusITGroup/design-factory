import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-generalized-bindings-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="multi-arg-group">
      <legend id="multi-arg-group">Multi-argument call</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="multi-arg-a" [checked]="selectedSeat === 'A'" (change)="selectSeat('cabin-1', 'A')" />
        <label class="form-check-label" for="multi-arg-a">Seat A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="multi-arg-b" [checked]="selectedSeat === 'B'" (change)="selectSeat('cabin-1', 'B')" />
        <label class="form-check-label" for="multi-arg-b">Seat B</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="member-chain-group">
      <legend id="member-chain-group">Member chain</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="member-chain-a" [checked]="preferences.notifications === 'email'" (click)="preferences.notifications = 'email'" />
        <label class="form-check-label" for="member-chain-a">Email</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="member-chain-b" [checked]="preferences.notifications === 'sms'" (click)="preferences.notifications = 'sms'" />
        <label class="form-check-label" for="member-chain-b">SMS</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="ternary-group">
      <legend id="ternary-group">Ternary expression</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="ternary-a" [checked]="selectedTier === 'gold'" (change)="setTier(isPromoActive ? 'gold' : fallbackTier)" />
        <label class="form-check-label" for="ternary-a">Gold</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="ternary-b" [checked]="selectedTier === 'silver'" (change)="setTier(isPromoActive ? 'silver' : fallbackTier)" />
        <label class="form-check-label" for="ternary-b">Silver</label>
      </div>
    </fieldset>
  `,
  imports: [FormsModule]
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
