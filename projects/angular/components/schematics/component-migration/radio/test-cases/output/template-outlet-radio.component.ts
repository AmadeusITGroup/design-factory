import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-template-outlet-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="outlet-group">
      <df-label id="outlet-group">Outlet options</df-label>
      <df-radio-group [formField]="outletField">
      @for (item of outletItems; track item.id) {
        <ng-container *ngTemplateOutlet="radioItemTemplate; context: { $implicit: item }"></ng-container>
      }
      </df-radio-group>
    </df-form-field>
    <ng-template #radioItemTemplate let-item>
        <df-radio [value]="item.id">{{ item.label }}</df-radio>
    </ng-template>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="nested-outlet-group">
      <df-label id="nested-outlet-group">Nested outlet options</df-label>
      <df-radio-group [formField]="nestedOutletField">
      <ng-container *ngTemplateOutlet="outerTemplate"></ng-container>
      </df-radio-group>
    </df-form-field>
    <ng-template #outerTemplate>
      <ng-container *ngTemplateOutlet="innerTemplate"></ng-container>
    </ng-template>
    <ng-template #innerTemplate>
        <df-radio value="a" id="nested-outlet-a">Option A</df-radio>
        <df-radio value="b" id="nested-outlet-b">Option B</df-radio>
    </ng-template>
  `,
  imports: [FormField, NgTemplateOutlet, DfRadio, DfRadioGroup, DfFormField, DfLabel]
})
export class TemplateOutletRadioComponent {
  outletField = form(signal('sms'));
  outletItems = [
    { id: 'sms', label: 'SMS' },
    { id: 'push', label: 'Push' }
  ];
  nestedOutletField = form(signal('a'));
}
