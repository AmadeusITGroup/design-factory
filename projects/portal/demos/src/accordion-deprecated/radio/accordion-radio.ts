import { Component, inject } from '@angular/core';
import {
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';

@Component({
  selector: 'df-demo-accordion-deprecated-radio',
  templateUrl: './accordion-radio.html',
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,

    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule,
    DfInsertIconDirective,
    NgbAlert
  ]
})
export class DfdAccordionRadio {
  readonly items = [
    { id: 'panel1', value: 'option1', disabled: false },
    { id: 'panel2', value: 'option2', disabled: false },
    { id: 'panel3', value: 'option3', disabled: true }
  ];
  readonly formGroup = inject(NonNullableFormBuilder).group({ option: '' });

  // This method ensures the form value is patched in case the user's click was not perfect on the label or the radio
  onShow(id: string) {
    const openItem = this.items.find((item) => item.id === id)!;
    this.formGroup.patchValue({ option: openItem.value });
  }

  clickPanel(item: NgbAccordionItem, input: HTMLInputElement) {
    if (!item.disabled) {
      item.expand();
      input.focus();
    }
  }
}
