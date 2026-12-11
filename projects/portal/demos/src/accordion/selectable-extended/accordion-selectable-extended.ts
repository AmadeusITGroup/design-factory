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
  selector: 'df-demo-accordion-mastercard-content',
  template: `Components for Mastercard payment`
})
class MastercardContentComponent {}

@Component({
  selector: 'df-demo-accordion-visa-content',
  template: `Components for Visa payment`
})
class VisaContentComponent {}

@Component({
  selector: 'df-demo-accordion-paypal-content',
  template: `Components for Paypal payment`
})
class PaypalContentComponent {}

type PaymentOption = {
  id: string;
  name: string;
  value: string;
  badgeValue?: string;
  subtitle?: string;
  data?: string;
  content: Type<any>;
};

@Component({
  selector: 'df-demo-accordion-selectable-extended',
  templateUrl: './accordion-selectable-extended.html',
  imports: [
    DfBadge,
    DfAccordionSelectable,
    DfAccordionItemSelectable,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfAccordionItemSelectableSubsection,
    FormField,
    NgComponentOutlet
  ]
})
export class DfDemoAccordionSelectableExtended {
  readonly items: PaymentOption[] = [
    {
      id: 'panel1',
      name: 'Mastercard',
      value: 'method1',
      badgeValue: 'Charging fees',
      subtitle: 'John Smith 05/28',
      data: 'XXXX.1234',
      content: MastercardContentComponent
    },
    {
      id: 'panel2',
      name: 'Visa',
      value: 'method2',
      badgeValue: 'Charging fees',
      content: VisaContentComponent
    },
    {
      id: 'panel3',
      name: 'Paypal',
      value: 'method3',
      content: PaypalContentComponent
    }
  ];

  readonly model = signal('');
  readonly f = form(this.model);
}
