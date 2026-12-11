import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, type DfSelectEntry } from '@design-factory/angular/select';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-select-groups',
  imports: [JsonPipe, DfFormField, DfLabel, DfMultiSelect, DfToggle],
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>Destinations</df-label>
        <df-multi-select
          [options]="cities"
          [(value)]="selectedCities"
          [selectableGroups]="selectableGroups()"
          placeholder="Select cities"
          clearable
        />
      </df-form-field>
      <df-toggle [(checked)]="selectableGroups" aria-label="Enable group selection">Enable group selection</df-toggle>
    </div>
    <p class="mt-5">
      Selected destinations: <code>{{ selectedCities() | json }}</code>
    </p>
  `
})
export class DfDemoSelectGroups {
  readonly cities: readonly DfSelectEntry<string>[] = [
    {
      label: 'Île-de-France',
      options: [
        { value: 'paris', label: 'Paris' },
        { value: 'versailles', label: 'Versailles' }
      ]
    },
    {
      label: 'Riviera',
      options: [
        { value: 'nice', label: 'Nice' },
        { value: 'cannes', label: 'Cannes', disabled: true },
        { value: 'antibes', label: 'Antibes' }
      ]
    },
    {
      label: 'Unavailable',
      disabled: true,
      options: [{ value: 'lyon', label: 'Lyon' }]
    }
  ];
  readonly selectedCities = signal<string[]>(['nice']);
  readonly selectableGroups = signal(true);
}
