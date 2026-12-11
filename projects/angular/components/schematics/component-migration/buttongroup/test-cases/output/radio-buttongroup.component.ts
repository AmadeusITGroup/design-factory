import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-radio-buttongroup',
  template: `
    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Payment method" formControlName="paymentMethod" appearance="outline">
      <df-radio-button value="card" id="payment-card">Credit card</df-radio-button>

      <df-radio-button value="paypal" id="payment-paypal" [disabled]="paypalDisabled">PayPal</df-radio-button>
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Cabin class" [(ngModel)]="cabinClass">
      <df-radio-button value="economy" id="cabin-economy">Economy</df-radio-button>

      <df-radio-button value="business" id="cabin-business">Business</df-radio-button>
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Time slot" [(value)]="settings[&quot;timeSlot&quot;]" size="sm" spaced appearance="outline">
      <df-radio-button value="06:30" id="slot-1">06:30</df-radio-button>

      <df-radio-button value="07:30" id="slot-2">07:30</df-radio-button>
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration buttongroup.radio-no-form-binding): [human] This radio button group has no reactive value source to hoist. Add a group binding manually after conversion if the group should be controlled. -->
    <df-radio-button-group aria-label="Uncontrolled preference" size="lg" appearance="outline">
      <df-radio-button value="left" id="pref-left">Left</df-radio-button>

      <df-radio-button value="right" id="pref-right">Right</df-radio-button>
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.radio-dynamic-name): Radio button name binding could not be migrated safely. Hoist a uniform name onto df-radio-button-group after verifying the intended grouping. -->
    <div class="btn-group" aria-label="Dynamic name preference">
      <input class="btn-check" type="radio" formControlName="dynamicChoice" [name]="dynamicGroupName" value="left" />
      <label class="btn btn-outline-primary">Left</label>

      <input class="btn-check" type="radio" formControlName="dynamicChoice" value="right" />
      <label class="btn btn-outline-primary">Right</label>
    </div>

    <!-- TODO(df-migration buttongroup.radio-mixed-form-binding): [human] Radio button items use mixed value-binding patterns, or a checked handler could not be rewritten safely. Review the group manually. -->
    <div class="btn-group" aria-label="Mixed binding preference">
      <input class="btn-check" type="radio" formControlName="mixedChoice" value="left" />
      <label class="btn btn-outline-primary">Left</label>

      <input class="btn-check" type="radio" [(ngModel)]="mixedChoice" value="right" />
      <label class="btn btn-outline-primary">Right</label>
    </div>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Missing label preference" [(ngModel)]="missingLabelChoice" appearance="outline">
      <df-radio-button value="left">Left</df-radio-button>

      <!-- TODO(df-migration buttongroup.radio-missing-label): [human] This df-radio-button has no recognizable label content. Add a label so the option is accessible. -->
      <df-radio-button value="right"></df-radio-button>
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Escaped ampersands" [formControl]="controls &amp;&amp; fallbackControl" [name]="radioNames &amp;&amp; fallbackName" appearance="outline">
      <df-radio-button [value]="&quot;A&amp;B&quot;">A ampersand</df-radio-button>

      <df-radio-button value="C&amp;D">C ampersand</df-radio-button>
    </df-radio-button-group>
  `,
  imports: [FormsModule, ReactiveFormsModule, DfRadioButton, DfRadioButtonGroup]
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
