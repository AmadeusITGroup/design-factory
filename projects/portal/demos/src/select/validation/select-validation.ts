import { Component, signal } from '@angular/core';
import { form, FormField, minLength, required } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-validation',
  imports: [FormField, DfButton, DfFormField, DfLabel, DfHint, DfError, DfSelect, DfMultiSelect],
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>Departure city</df-label>
        <df-select [options]="cities" [formField]="tripForm.departure" placeholder="Select a city" clearable />
        <df-error on="required">Choose a departure city.</df-error>
      </df-form-field>
      <df-form-field>
        <df-label>Destinations</df-label>
        <df-multi-select [options]="cities" [formField]="tripForm.destinations" placeholder="Select cities" clearable />
        <df-hint>Choose at least one destination.</df-hint>
        <df-error on="minLength">Choose at least one destination.</df-error>
      </df-form-field>
    </div>
    <button dfButton type="button" appearance="outline" class="mt-5" (click)="validate()">Validate</button>
  `
})
export class DfDemoSelectValidation {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes' }
  ];
  readonly model = signal<{ departure: string | null; destinations: string[] }>({
    departure: null,
    destinations: []
  });
  readonly tripForm = form(this.model, (path) => {
    required(path.departure);
    required(path.destinations);
    minLength(path.destinations, 1);
  });

  validate(): void {
    this.tripForm.departure().markAsTouched();
    this.tripForm.destinations().markAsTouched();
  }
}
