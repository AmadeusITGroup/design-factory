import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-template-outlet-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="outlet-group">
      <legend id="outlet-group">Outlet options</legend>
      @for (item of outletItems; track item.id) {
        <ng-container *ngTemplateOutlet="radioItemTemplate; context: { $implicit: item }"></ng-container>
      }
    </fieldset>
    <ng-template #radioItemTemplate let-item>
      <div class="form-check">
        <input class="form-check-input" type="radio" [value]="item.id" [formField]="outletField" />
        <label class="form-check-label">{{ item.label }}</label>
      </div>
    </ng-template>

    <fieldset role="radiogroup" aria-labelledby="nested-outlet-group">
      <legend id="nested-outlet-group">Nested outlet options</legend>
      <ng-container *ngTemplateOutlet="outerTemplate"></ng-container>
    </fieldset>
    <ng-template #outerTemplate>
      <ng-container *ngTemplateOutlet="innerTemplate"></ng-container>
    </ng-template>
    <ng-template #innerTemplate>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="nested-outlet-a" value="a" [formField]="nestedOutletField" />
        <label class="form-check-label" for="nested-outlet-a">Option A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="nested-outlet-b" value="b" [formField]="nestedOutletField" />
        <label class="form-check-label" for="nested-outlet-b">Option B</label>
      </div>
    </ng-template>
  `,
  imports: [FormField, NgTemplateOutlet]
})
export class TemplateOutletRadioComponent {
  outletField = form(signal('sms'));
  outletItems = [
    { id: 'sms', label: 'SMS' },
    { id: 'push', label: 'Push' }
  ];
  nestedOutletField = form(signal('a'));
}
