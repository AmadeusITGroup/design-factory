import { Component, computed, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfMultiSelect,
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
    DfIcon,
    DfMultiSelect,
    DfSelectOptionTemplate,
    DfSelectValueTemplate,
    DfSelectHeaderTemplate,
    DfSelectFooterTemplate
  ],
  template: `
    <div class="d-flex flex-wrap align-items-end column-gap-5 row-gap-2">
      <df-form-field style="flex: 0 1 420px; min-width: 0">
        <df-label>Flight extras</df-label>
        <df-multi-select [options]="options" [(value)]="selected" placeholder="Choose extras" clearable>
          <ng-template dfSelectHeader>
            <div class="d-flex align-items-center gap-3 px-5 py-3 border-bottom">
              <df-icon class="fa-light fa-plane" />
              <strong>Paris to Lisbon</strong>
              <span class="ms-auto">1 passenger</span>
            </div>
          </ng-template>
          <ng-template dfSelectOption let-option>
            <span class="d-flex justify-content-between gap-3">
              <span>{{ option.value.name }}</span>
              <span>€{{ option.value.price }}</span>
            </span>
          </ng-template>
          <ng-template dfSelectValue let-option>{{ option.value.name }}</ng-template>
          <ng-template dfSelectFooter>
            <div class="d-flex justify-content-between px-5 py-3 border-top fw-bold">
              <span>Extras total</span>
              <span>€{{ total() }}</span>
            </div>
          </ng-template>
        </df-multi-select>
      </df-form-field>
      <output class="py-3"
        >Total <strong class="ms-2">€{{ total() }}</strong></output
      >
    </div>
  `
})
export class DfDemoSelectTemplates {
  readonly extras = [
    { name: 'Checked bag', price: 35 },
    { name: 'Priority boarding', price: 12 },
    { name: 'Lounge access', price: 40 },
    { name: 'In-flight Wi-Fi', price: 8 }
  ];
  readonly options = this.extras.map((extra) => ({
    label: `${extra.name}, €${extra.price}`,
    value: extra
  }));
  readonly selected = signal([this.extras[0]]);
  readonly total = computed(() => this.selected().reduce((sum, extra) => sum + extra.price, 0));
}
