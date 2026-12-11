import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-selection',
  imports: [JsonPipe, DfButton, DfFormField, DfLabel, DfSelect],
  template: `
    <df-form-field style="max-width: 420px">
      <df-label>City</df-label>
      <df-select [options]="cities" [(value)]="city" placeholder="Select a city" clearable />
    </df-form-field>
    <p class="mt-5">
      Value: <code>{{ city() | json }}</code>.
    </p>
    <div class="d-flex flex-wrap gap-5">
      <button dfButton type="button" appearance="outline" (click)="city.set('paris')">Select Paris</button>
      <button dfButton type="button" appearance="outline" (click)="city.set(null)">Reset selection</button>
    </div>
  `
})
export class DfDemoSelectSelection {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes' }
  ];
  readonly city = signal<string | null>('nice');
}
