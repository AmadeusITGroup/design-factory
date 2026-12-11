import { Component, inject, Type } from '@angular/core';
import {
  NgbAccordionBody,
  NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { NgComponentOutlet } from '@angular/common';

@Component({
  selector: 'df-e2e-test-accordion-radio-custom-mastercard',
  template: `Components for Mastercard payment`
})
class MastercardComponent {}

@Component({
  selector: 'df-e2e-test-accordion-radio-custom-visa',
  template: `Components for Visa payment`
})
class VisaComponent {}

@Component({
  selector: 'df-e2e-test-accordion-radio-custom-paypal',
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
  template: ` <form [formGroup]="formGroup">
    <div
      (show)="onShow($event)"
      [closeOthers]="true"
      class="df-accordion-radio form-check ps-0"
      ngbAccordion
      role="radiogroup"
      aria-label="Accordion radio group"
    >
      @for (item of items; track item) {
        <div #accordionItem="ngbAccordionItem" [ngbAccordionItem]="item.id">
          <h3 class="d-flex" ngbAccordionHeader>
            <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
            <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
            <div
              (click)="!accordionItem.disabled && accordionItem.expand(); input.focus()"
              [id]="accordionItem.toggleId"
              class="flex-grow-1 accordion-button d-flex flex-column align-items-start"
            >
              <div class="d-flex align-items-center">
                <input
                  #input
                  [value]="item.value"
                  class="form-check-input me-2 mt-0 ms-0"
                  formControlName="option"
                  [id]="item.id + 'input'"
                  type="radio"
                  name="option"
                />
                <label class="flex-grow-1" [for]="item.id + 'input'">
                  <div class="d-flex align-items-center">
                    <span>{{ item.name }}</span>
                    @if (item.badgeValue !== undefined) {
                      <span class="badge rounded-pill bg-neutral df-badge-sm ms-3">{{ item.badgeValue }}</span>
                    }
                  </div>
                </label>
              </div>
              @if (item.data || item.subtitle) {
                <div>
                  <span class="fw-normal">{{ item.subtitle }}</span>
                  <br />
                  <span class="fw-normal"> {{ item.data }}</span>
                </div>
              }
            </div>
          </h3>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template [ngComponentOutlet]="item.content" />
            </div>
          </div>
        </div>
      }
    </div>
  </form>`,
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule,
    NgComponentOutlet
  ]
})
export class LegacyAccordionSelectableCustom {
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
