import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-radio-buttongroup',
  template: `
    <div class="btn-group" role="radiogroup" aria-label="Payment method">
      <input class="btn-check" type="radio" id="payment-card" name="paymentMethod" formControlName="paymentMethod" value="card" />
      <label class="btn btn-outline-primary" for="payment-card">Credit card</label>

      <input
        class="btn-check"
        type="radio"
        id="payment-paypal"
        name="paymentMethod"
        formControlName="paymentMethod"
        value="paypal"
        [disabled]="paypalDisabled"
      />
      <label class="btn btn-outline-primary" for="payment-paypal">PayPal</label>
    </div>

    <div class="btn-group" aria-label="Cabin class">
      <input class="btn-check" type="radio" id="cabin-economy" [(ngModel)]="cabinClass" value="economy" />
      <label class="btn btn-primary" for="cabin-economy">Economy</label>

      <input class="btn-check" type="radio" id="cabin-business" [(ngModel)]="cabinClass" value="business" />
      <label class="btn btn-primary" for="cabin-business">Business</label>
    </div>

    <div class="btn-group btn-group-sm df-btn-group-spaced" aria-label="Time slot">
      <input
        class="btn-check"
        type="radio"
        id="slot-1"
        name="timeSlot"
        [checked]="settings['timeSlot'] === '06:30'"
        (change)="settings['timeSlot'] = '06:30'"
      />
      <label class="btn btn-outline-primary" for="slot-1">06:30</label>

      <input
        class="btn-check"
        type="radio"
        id="slot-2"
        name="timeSlot"
        [checked]="settings['timeSlot'] === '07:30'"
        (change)="settings['timeSlot'] = '07:30'"
      />
      <label class="btn btn-outline-primary" for="slot-2">07:30</label>
    </div>

    <div class="btn-group btn-group-lg" aria-label="Uncontrolled preference">
      <input class="btn-check" type="radio" id="pref-left" value="left" />
      <label class="btn btn-outline-primary" for="pref-left">Left</label>

      <input class="btn-check" type="radio" id="pref-right" value="right" />
      <label class="btn btn-outline-primary" for="pref-right">Right</label>
    </div>

    <div class="btn-group" aria-label="Dynamic name preference">
      <input class="btn-check" type="radio" formControlName="dynamicChoice" [name]="dynamicGroupName" value="left" />
      <label class="btn btn-outline-primary">Left</label>

      <input class="btn-check" type="radio" formControlName="dynamicChoice" value="right" />
      <label class="btn btn-outline-primary">Right</label>
    </div>

    <div class="btn-group" aria-label="Mixed binding preference">
      <input class="btn-check" type="radio" formControlName="mixedChoice" value="left" />
      <label class="btn btn-outline-primary">Left</label>

      <input class="btn-check" type="radio" [(ngModel)]="mixedChoice" value="right" />
      <label class="btn btn-outline-primary">Right</label>
    </div>

    <div class="btn-group" aria-label="Missing label preference">
      <input class="btn-check" type="radio" [(ngModel)]="missingLabelChoice" value="left" />
      <label class="btn btn-outline-primary">Left</label>

      <input class="btn-check" type="radio" [(ngModel)]="missingLabelChoice" value="right" />
    </div>

    <div class="btn-group" aria-label="Escaped ampersands">
      <input class="btn-check" type="radio" [formControl]="controls &amp;&amp; fallbackControl" [name]="radioNames &amp;&amp; fallbackName" [value]="'A&amp;B'" />
      <label class="btn btn-outline-primary">A ampersand</label>

      <input class="btn-check" type="radio" [formControl]="controls &amp;&amp; fallbackControl" [name]="radioNames &amp;&amp; fallbackName" value="C&amp;D" />
      <label class="btn btn-outline-primary">C ampersand</label>
    </div>
  `,
  imports: [FormsModule, ReactiveFormsModule]
})
export class RadioButtongroupComponent {
  paypalDisabled = false;
  cabinClass = 'economy';
  settings = { timeSlot: '06:30' };
  mixedChoice = 'left';
  missingLabelChoice = 'left';
  dynamicGroupName = 'dynamicChoice';
  fallbackControl = new FormControl('A&B');
  fallbackName = 'fallback';
  controls = {};
  radioNames = {};
}
