import { Component, signal, Type } from '@angular/core';
import {
  DfAccordionSelectable,
  DfAccordionItemBody,
  DfAccordionItemSelectable,
  DfAccordionItemTitle,
  DfAccordionItemSelectableSubsection
} from '@design-factory/angular/accordion';
import { DfBadge } from '@design-factory/angular/badge';
import { form, FormField } from '@angular/forms/signals';
import { NgComponentOutlet } from '@angular/common';

@Component({
  selector: 'df-demo-accordion-radio-custom-mastercard',
  template: `Components for Mastercard payment`
})
class MastercardComponent {}

@Component({
  selector: 'df-demo-accordion-radio-custom-visa',
  template: `Components for Visa payment`
})
class VisaComponent {}

@Component({
  selector: 'df-demo-accordion-radio-custom-paypal',
  template: `Components for Paypal payment`
})
class PaypalComponent {}

type CardOption = {
  id: string;
  name: string;
  value: string;
  badgeValue?: string;
  subtitle?: string;
  data?: string;
  content: Type<any>;
};

@Component({
  selector: 'df-demo-accordion-radio-custom',
  template: `
    <form>
      <df-accordion-selectable [itemHeadingLevel]="3" ariaLabel="Accordion radio group" [formField]="f">
        @for (item of items; track item) {
          <df-accordion-item-selectable [id]="item.id" [value]="item.value">
            <ng-template dfAccordionItemTitle>
              <span style="display: flex; align-items: center">
                <span>{{ item.name }}</span>
                @if (item.badgeValue !== undefined) {
                  <df-badge type="neutral" size="sm" style="margin-inline-start: 0.75rem">{{
                    item.badgeValue
                  }}</df-badge>
                }
              </span>
            </ng-template>
            <ng-template dfAccordionItemSelectableSubsection>
              @if (item.data || item.subtitle) {
                <div style="font-weight: normal">
                  <span>{{ item.subtitle }}</span>
                  <br />
                  <span>{{ item.data }}</span>
                </div>
              }
            </ng-template>
            <ng-template dfAccordionItemBody>
              <ng-template [ngComponentOutlet]="item.content" />
            </ng-template>
          </df-accordion-item-selectable>
        }
      </df-accordion-selectable>
    </form>
  `,
  imports: [
    DfAccordionSelectable,
    DfAccordionItemSelectable,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfAccordionItemSelectableSubsection,
    DfBadge,
    FormField,
    NgComponentOutlet
  ]
})
export class AccordionSelectableCustom {
  readonly items: CardOption[] = [
    {
      id: 'panel1',
      name: 'Mastercard',
      value: 'method1',
      badgeValue: 'Charging fees',
      subtitle: 'John Smith 05/28',
      data: 'XXXX.1234',
      content: MastercardComponent
    },
    { id: 'panel2', name: 'Visa', value: 'method2', badgeValue: 'Charging fees', content: VisaComponent },
    { id: 'panel3', name: 'Paypal', value: 'method3', content: PaypalComponent }
  ];
  readonly model = signal('');
  readonly f = form(this.model);
}
