import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import {
  DfMultiSelect,
  DfOption,
  DfSelect,
  DfSelectFooterTemplate,
  DfSelectHeaderTemplate,
  DfSelectOptionTemplate,
  DfSelectValueTemplate
} from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-templates',
  imports: [
    DfFormField,
    DfLabel,
    DfSelect,
    DfMultiSelect,
    DfOption,
    DfSelectOptionTemplate,
    DfSelectValueTemplate,
    DfSelectHeaderTemplate,
    DfSelectFooterTemplate
  ],
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>City</df-label>
        <df-select [(value)]="city" placeholder="Select a city" clearable>
          <df-option value="paris" label="Paris"><strong>Paris</strong> (capital)</df-option>
          <df-option value="nice" label="Nice" />
          <ng-template dfSelectOption let-option
            ><strong>{{ option.label }}</strong> (coastal city)</ng-template
          >
          <ng-template dfSelectValue let-option>{{ option.label }}</ng-template>
          <ng-template dfSelectHeader>
            <div class="px-5 py-3 border-bottom"><strong>Available cities</strong></div>
          </ng-template>
          <ng-template dfSelectFooter>
            <div class="px-5 py-3 border-top">Choose one city</div>
          </ng-template>
        </df-select>
      </df-form-field>
      <df-form-field>
        <df-label>Destinations</df-label>
        <df-multi-select [options]="cities" [(value)]="selectedCities" placeholder="Select destinations" clearable>
          <ng-template dfSelectOption let-option let-selected="selected">
            <strong>{{ option.label }}</strong>
            @if (selected) {
              <span> (selected)</span>
            }
          </ng-template>
          <ng-template dfSelectValue let-option>To {{ option.label }}</ng-template>
        </df-multi-select>
      </df-form-field>
    </div>
  `
})
export class DfDemoSelectTemplates {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' }
  ];
  readonly city = signal<string | null>('paris');
  readonly selectedCities = signal<string[]>(['nice']);
}
