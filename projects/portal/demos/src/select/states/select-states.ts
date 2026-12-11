import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-states',
  imports: [DfFormField, DfLabel, DfSelect, DfMultiSelect],
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      @for (size of sizes; track size) {
        <df-form-field [size]="size">
          <df-label>City ({{ size }})</df-label>
          <df-select [options]="cities" value="paris" clearable />
        </df-form-field>
      }
      <df-form-field>
        <df-label>Readonly city</df-label>
        <df-select [options]="cities" value="paris" readonly clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Disabled city</df-label>
        <df-select [options]="cities" value="paris" disabled clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Readonly destinations</df-label>
        <df-multi-select [options]="cities" [value]="['paris', 'nice']" readonly clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Disabled destinations</df-label>
        <df-multi-select [options]="cities" [value]="['paris', 'nice']" disabled clearable />
      </df-form-field>
    </div>
  `
})
export class DfDemoSelectStates {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' }
  ];
}
