import { Component, inject } from '@angular/core';
import {
  NgbAccordionBody,
  NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  template: `
    <div class="d-flex flex-column gap-4">
      @for (size of accordionSizes; track size) {
        <form [formGroup]="formGroup">
          <div
            (show)="onShow($event)"
            [closeOthers]="true"
            [class]="'df-accordion-radio form-check ps-0 ' + size"
            ngbAccordion
            role="radiogroup"
          >
            <div #item1="ngbAccordionItem" [ngbAccordionItem]="size + '-' + items[0].id" [collapsed]="false">
              <h3 class="d-flex" ngbAccordionHeader>
                <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
                <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
                <div
                  (click)="clickPanel(item1, input1)"
                  [id]="item1.toggleId"
                  class="flex-grow-1 d-flex accordion-button align-center"
                >
                  <input
                    #input1
                    [value]="items[0].value"
                    class="form-check-input me-2 mt-0 ms-0"
                    formControlName="option"
                    [id]="size + '-option1-id'"
                    type="radio"
                    name="option"
                  />
                  <label class="flex-grow-1 d-flex justify-content-between" [for]="size + '-option1-id'">
                    <span>First</span></label
                  >
                </div>
              </h3>
              <div ngbAccordionCollapse>
                <div ngbAccordionBody>
                  <ng-template> {{ BODY }}</ng-template>
                </div>
              </div>
            </div>
            <div #item2="ngbAccordionItem" [ngbAccordionItem]="size + '-' + items[1].id">
              <h3 class="d-flex" ngbAccordionHeader>
                <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
                <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
                <div
                  (click)="clickPanel(item2, input2)"
                  [id]="item2.toggleId"
                  class="flex-grow-1 d-flex accordion-button align-center"
                >
                  <input
                    #input2
                    [value]="items[1].value"
                    class="form-check-input me-2 mt-0 ms-0"
                    formControlName="option"
                    [id]="size + '-option2-id'"
                    type="radio"
                    name="option"
                  />
                  <label class="flex-grow-1 d-flex justify-content-between" [for]="size + '-option2-id'">
                    <span>Second</span></label
                  >
                </div>
              </h3>
              <div ngbAccordionCollapse>
                <div ngbAccordionBody>
                  <ng-template> {{ BODY }}</ng-template>
                </div>
              </div>
            </div>
            <div #item3="ngbAccordionItem" [disabled]="items[2].disabled" [ngbAccordionItem]="size + '-' + items[2].id">
              <h3 class="d-flex" ngbAccordionHeader>
                <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
                <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
                <div
                  (click)="clickPanel(item3, input3)"
                  [class.disabled]="items[2].disabled"
                  [id]="item3.toggleId"
                  class="flex-grow-1 d-flex accordion-button align-center"
                >
                  <input
                    #input3
                    [attr.disabled]="items[2].disabled"
                    [class.disabled]="items[2].disabled"
                    [value]="items[2].value"
                    class="form-check-input me-2 mt-0 ms-0"
                    formControlName="option"
                    [id]="size + '-option3-id'"
                    type="radio"
                    name="option"
                  />
                  <label class="flex-grow-1 d-flex justify-content-between" [for]="size + '-option3-id'">
                    <span>Disabled</span></label
                  >
                </div>
              </h3>
              <div ngbAccordionCollapse>
                <div ngbAccordionBody>
                  <ng-template> {{ BODY }}</ng-template>
                </div>
              </div>
            </div>
          </div>
        </form>
      }
    </div>
  `,
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule
  ]
})
export class LegacyAccordionSelectableSizes {
  readonly accordionSizes = ['df-accordion-sm', '', 'df-accordion-lg'];
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.`;

  readonly items = [
    { id: 'panel1', value: 'option1', disabled: false },
    { id: 'panel2', value: 'option2', disabled: false },
    { id: 'panel3', value: 'option3', disabled: true }
  ];
  readonly formGroup = inject(NonNullableFormBuilder).group({ option: '' });

  // This method ensures the form value is patched in case the user's click was not perfect on the label or the radio
  onShow(id: string) {
    const openItem = this.items.find((item) => id.endsWith(`-${item.id}`))!;
    this.formGroup.patchValue({ option: openItem.value });
  }

  clickPanel(item: NgbAccordionItem, input: HTMLInputElement) {
    if (!item.disabled) {
      item.expand();
      input.focus();
    }
  }
}
