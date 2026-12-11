import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bindings-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="billing-cycle">
      <df-label id="billing-cycle">Billing cycle</df-label>
      <df-radio-group [formControl]="billingCycleControl">
        <df-radio value="monthly" id="monthly">Monthly</df-radio>
        <df-radio value="yearly" id="yearly">Yearly</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-radio-group
      class="d-flex"
      aria-labelledby="barcode-alignment-label"
     [ngModel]="value.alignment" (ngModelChange)="alignChange($event)">
      @for (align of alignments; track align) {
          <df-radio [value]="align" id="logo-{{ align }}" [disabled]="readOnly">{{ 'ui.reportTemplate.alignment.' + align + '.label' | tr }}</df-radio>
      }
    </df-radio-group>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-radio-group aria-label="Read-only alignment" [ngModel]="value.alignment">
        <df-radio value="left">Left</df-radio>
        <df-radio value="right">Right</df-radio>
    </df-radio-group>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="trip-type">
      <df-label id="trip-type">Trip type</df-label>
      <df-radio-group formControlName="tripType">
        <df-radio value="oneWay" id="one-way">One-way</df-radio>
        <df-radio value="return" id="return">Return</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="cabin-class">
      <df-label id="cabin-class">Cabin class</df-label>
      <df-radio-group [(ngModel)]="cabinClass">
        <df-radio value="economy" id="economy">Economy</df-radio>
        <df-radio value="business" id="business">Business</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="layout-options">
      <df-label id="layout-options">Layout options</df-label>
      <df-radio-group [formControl]="layoutControl">
      @for (option of layoutOptions; track option.id) {
          <df-radio [value]="option.id" class="col-sm-4 mt-2">{{ option.label }}</df-radio>
      }
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="commission-options">
      <df-label id="commission-options">Commission options</df-label>
      <df-radio-group [formControl]="commissionControl">
        <df-radio value="both" class="col-md-4 fw-500">{{ "Both" }}</df-radio>
        <df-radio value="commissionable" class="col-md-4 fw-500"><span>{{ "Commissionable only" }}</span></df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="property-list-type">
      <df-label id="property-list-type">Property list type</df-label>
      <df-radio-group [(ngModel)]="propertyCodeListType">
      <df-radio value="byProperty" class="me-2 d-inline-flex pe-4">By property</df-radio>
      @if (showBrandOption) {
        <df-radio value="byBrand" class="me-2 d-inline-flex pe-4">By brand</df-radio>
      }
      <df-radio value="byRange" class="me-2 d-inline-flex pe-4">By range</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="checked-assignment-group">
      <df-label id="checked-assignment-group">Checked assignment</df-label>
      <df-radio-group [(value)]="selectedSeat">
        <df-radio value="A" id="checked-a">Seat A</df-radio>
        <df-radio value="B" id="checked-b">Seat B</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="checked-call-group">
      <df-label id="checked-call-group">Checked call</df-label>
      <df-radio-group [value]="selectedChoice" (valueChange)="selectChoice($event)">
        <df-radio [value]="optionA.id" id="checked-call-a">Choice A</df-radio>
        <df-radio [value]="optionB.id" id="checked-call-b">Choice B</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="loop-group">
      <df-label id="loop-group">Looped options</df-label>
      <df-radio-group [value]="selectedLoop" (valueChange)="selectLoop($event)">
      @for (option of options; track option.id) {
          <df-radio [value]="option.id">{{ option.label }}</df-radio>
      }
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="escaping-group">
      <df-label id="escaping-group">Escaped attributes</df-label>
      <df-radio-group [formControl]="controls[&quot;choice&quot;]" [name]="radioNames[&quot;choice&quot;]">
        <df-radio [value]="&quot;A\&quot;B&quot;">A quote</df-radio>
        <df-radio value="C&quot;D">C quote</df-radio>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="escaping-ampersand-group">
      <df-label id="escaping-ampersand-group">Escaped ampersands</df-label>
      <df-radio-group [formControl]="controls &amp;&amp; fallbackControl" [name]="radioNames &amp;&amp; fallbackName">
        <df-radio [value]="&quot;A&amp;B&quot;">A ampersand</df-radio>
        <df-radio value="C&amp;D">C ampersand</df-radio>
      </df-radio-group>
    </df-form-field>
  `,
  imports: [ReactiveFormsModule, FormsModule, DfRadio, DfRadioGroup, DfFormField, DfLabel]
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
