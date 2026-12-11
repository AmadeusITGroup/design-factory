import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-multiple',
  imports: [JsonPipe, DfFormField, DfLabel, DfMultiSelect],
  template: `
    <df-form-field style="max-width: 420px">
      <df-label>Destinations</df-label>
      <df-multi-select [options]="cities" [(value)]="selectedCities" placeholder="Select cities" clearable />
    </df-form-field>
    <p class="mt-5">
      Values: <code>{{ selectedCities() | json }}</code>
    </p>
  `
})
export class DfDemoSelectMultiple {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes' },
    { value: 'aix', label: 'Aix-en-Provence' },
    { value: 'saint-remy', label: 'Saint-Remy-de-Provence' },
    { value: 'saint-jean', label: 'Saint-Jean-de-Saint-Maurice-sur-Loire' }
  ];
  readonly selectedCities = signal<string[]>(['paris', 'nice', 'cannes', 'aix', 'saint-remy', 'saint-jean']);
}
