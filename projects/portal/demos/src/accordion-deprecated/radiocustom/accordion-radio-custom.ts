import { Component, inject, Type } from '@angular/core';
import {
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { NgComponentOutlet } from '@angular/common';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom-mastercard',
  template: `Components for Mastercard payment`
})
class MastercardComponent {}

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom-visa',
  template: `Components for Visa payment`
})
class VisaComponent {}

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom-paypal',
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
  selector: 'df-demo-accordion-deprecated-radio-custom',
  templateUrl: './accordion-radio-custom.html',
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule,
    NgComponentOutlet,
    NgbAlert,
    DfInsertIconDirective
  ]
})
export class DfdAccordionRadioCustom {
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
  readonly formGroup = inject(NonNullableFormBuilder).group({ option: '' });

  // This method ensures the form value is patched in case the user's click was not perfect on the label or the radio
  onShow(id: string) {
    const openItem = this.items.find((item) => item.id === id)!;
    this.formGroup.patchValue({ option: openItem.value });
  }
}
