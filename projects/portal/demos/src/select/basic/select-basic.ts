import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfSelect, type DfSelectEntry } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-basic',
  imports: [DfFormField, DfLabel, DfSelect, DfMultiSelect],
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>City</df-label>
        <df-select [options]="cities" [(value)]="city" placeholder="Select a city" clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Cities</df-label>
        <df-multi-select [options]="cities" [(value)]="selectedCities" placeholder="Select cities" clearable />
      </df-form-field>
    </div>
  `
})
export class DfDemoSelectBasic {
  readonly cities: readonly DfSelectEntry<string>[] = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes', disabled: true }
  ];
  readonly city = signal<string | null>(null);
  readonly selectedCities = signal<string[]>([]);
}
