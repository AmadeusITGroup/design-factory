import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bindings-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="billing-cycle">
      <legend id="billing-cycle">Billing cycle</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="monthly" value="monthly" [formControl]="billingCycleControl" />
        <label class="form-check-label" for="monthly">Monthly</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="yearly" value="yearly" [formControl]="billingCycleControl" />
        <label class="form-check-label" for="yearly">Yearly</label>
      </div>
    </fieldset>

    <div
      role="radiogroup"
      class="d-flex"
      aria-labelledby="barcode-alignment-label"
    >
      @for (align of alignments; track align) {
        <div class="form-check">
          <input
            [ngModel]="value.alignment"
            (ngModelChange)="alignChange($event)"
            id="logo-{{ align }}"
            class="form-check-input"
            type="radio"
            value="{{ align }}"
            [disabled]="readOnly"
          />
          <label
            class="form-check-label me-5"
            for="logo-{{ align }}"
          >
            {{ 'ui.reportTemplate.alignment.' + align + '.label' | tr }}
          </label>
        </div>
      }
    </div>

    <div role="radiogroup" aria-label="Read-only alignment">
      <div class="form-check">
        <input class="form-check-input" type="radio" [ngModel]="value.alignment" value="left" />
        <label class="form-check-label">Left</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" [ngModel]="value.alignment" value="right" />
        <label class="form-check-label">Right</label>
      </div>
    </div>

    <fieldset role="radiogroup" aria-labelledby="trip-type">
      <legend id="trip-type">Trip type</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="one-way" value="oneWay" formControlName="tripType" />
        <label class="form-check-label" for="one-way">One-way</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="return" value="return" formControlName="tripType" />
        <label class="form-check-label" for="return">Return</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="cabin-class">
      <legend id="cabin-class">Cabin class</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="economy" value="economy" [(ngModel)]="cabinClass" />
        <label class="form-check-label" for="economy">Economy</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="business" value="business" [(ngModel)]="cabinClass" />
        <label class="form-check-label" for="business">Business</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="layout-options">
      <legend id="layout-options">Layout options</legend>
      @for (option of layoutOptions; track option.id) {
        <div class="form-check col-sm-4 mt-2">
          <input class="form-check-input" type="radio" [value]="option.id" [formControl]="layoutControl" />
          <span class="form-check-label">{{ option.label }}</span>
        </div>
      }
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="commission-options">
      <legend id="commission-options">Commission options</legend>
      <div class="form-check col-md-4 fw-500">
        <input class="form-check-input" type="radio" value="both" [formControl]="commissionControl" />
        {{ "Both" }}
      </div>
      <div class="form-check col-md-4 fw-500">
        <input class="form-check-input" type="radio" value="commissionable" [formControl]="commissionControl" />
        <span>{{ "Commissionable only" }}</span>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="property-list-type">
      <legend id="property-list-type">Property list type</legend>
      <label class="d-inline-flex pe-4" for="property-id">
        <input type="radio" class="form-check-input me-2" name="propertyId" [(ngModel)]="propertyCodeListType" value="byProperty" />
        By property
      </label>
      @if (showBrandOption) {
        <label class="d-inline-flex pe-4" for="brand-id">
          <input type="radio" class="form-check-input me-2" name="brandID" [(ngModel)]="propertyCodeListType" value="byBrand" />
          By brand
        </label>
      }
      <label class="d-inline-flex pe-4" for="range-id">
        <input type="radio" class="form-check-input me-2" name="rangeVal" [(ngModel)]="propertyCodeListType" value="byRange" />
        By range
      </label>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="checked-assignment-group">
      <legend id="checked-assignment-group">Checked assignment</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="checked-a" [checked]="selectedSeat === 'A'" (click)="selectedSeat = 'A'" />
        <label class="form-check-label" for="checked-a">Seat A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="checked-b" [checked]="'B' === selectedSeat" (click)="selectedSeat = 'B'" />
        <label class="form-check-label" for="checked-b">Seat B</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="checked-call-group">
      <legend id="checked-call-group">Checked call</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="checked-call-a" [value]="optionA.id" [checked]="selectedChoice === optionA.id" (change)="selectChoice(optionA.id)" />
        <label class="form-check-label" for="checked-call-a">Choice A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="checked-call-b" [value]="optionB.id" [checked]="optionB.id === selectedChoice" (change)="selectChoice(optionB.id)" />
        <label class="form-check-label" for="checked-call-b">Choice B</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="loop-group">
      <legend id="loop-group">Looped options</legend>
      @for (option of options; track option.id) {
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="option.id" [checked]="selectedLoop === option.id" (change)="selectLoop(option.id)" />
          <label class="form-check-label">{{ option.label }}</label>
        </div>
      }
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="escaping-group">
      <legend id="escaping-group">Escaped attributes</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" [formControl]="controls['choice']" [name]="radioNames['choice']" [value]="'A&quot;B'" />
        <label class="form-check-label">A quote</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" [formControl]="controls['choice']" [name]="radioNames['choice']" value="C&quot;D" />
        <label class="form-check-label">C quote</label>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="escaping-ampersand-group">
      <legend id="escaping-ampersand-group">Escaped ampersands</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" [formControl]="controls &amp;&amp; fallbackControl" [name]="radioNames &amp;&amp; fallbackName" [value]="'A&amp;B'" />
        <label class="form-check-label">A ampersand</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" [formControl]="controls &amp;&amp; fallbackControl" [name]="radioNames &amp;&amp; fallbackName" value="C&amp;D" />
        <label class="form-check-label">C ampersand</label>
      </div>
    </fieldset>
  `,
  imports: [ReactiveFormsModule, FormsModule]
})
export class BindingsRadioComponent {
  billingCycleControl = new FormControl('monthly');
  layoutControl = new FormControl('compact');
  commissionControl = new FormControl('both');
  value = { alignment: 'left' };
  alignments = ['left', 'right'];
  readOnly = false;
  cabinClass = 'economy';
  propertyCodeListType = 'byProperty';
  showBrandOption = true;
  selectedSeat = 'A';
  selectedChoice = 'a';
  selectedLoop = 'x';
  optionA = { id: 'a' };
  optionB = { id: 'b' };
  layoutOptions = [
    { id: 'compact', label: 'Compact' },
    { id: 'comfortable', label: 'Comfortable' }
  ];
  options = [
    { id: 'x', label: 'Loop A' },
    { id: 'y', label: 'Loop B' }
  ];
  controls = { choice: new FormControl('A"B') };
  radioNames = { choice: 'choice' };
  fallbackControl = new FormControl('A&B');
  fallbackName = 'fallback';

  alignChange(value: string) {
    this.value.alignment = value;
  }

  selectChoice(value: string) {
    this.selectedChoice = value;
  }

  selectLoop(value: string) {
    this.selectedLoop = value;
  }
}
