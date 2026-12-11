import { Component, signal } from '@angular/core';
import {
  DfAccordionSelectable,
  DfAccordionItemSelectable,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { form, FormField } from '@angular/forms/signals';

@Component({
  template: `
    <div style="display: flex; flex-direction: column; gap: 0.75rem">
      @for (size of accordionSizes; track size) {
        <form>
          <df-accordion-selectable [itemHeadingLevel]="3" [size]="size" [formField]="f">
            <df-accordion-item-selectable [id]="size + '-' + items[0].id" [value]="items[0].value" [expanded]="true">
              <ng-template dfAccordionItemTitle> First </ng-template>
              <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
            </df-accordion-item-selectable>
            <df-accordion-item-selectable [id]="size + '-' + items[1].id" [value]="items[1].value">
              <ng-template dfAccordionItemTitle> Second </ng-template>
              <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
            </df-accordion-item-selectable>
            <df-accordion-item-selectable [id]="size + '-' + items[2].id" [value]="items[2].value" [disabled]="true">
              <ng-template dfAccordionItemTitle> Disabled </ng-template>
              <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
            </df-accordion-item-selectable>
          </df-accordion-selectable>
        </form>
      }
    </div>
  `,
  imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle, FormField]
})
export class AccordionSelectableSizes {
  readonly accordionSizes: ('sm' | 'md' | 'lg')[] = ['sm', 'md', 'lg'];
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
  readonly model = signal('');
  readonly f = form(this.model);
}
