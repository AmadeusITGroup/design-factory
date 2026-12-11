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
    <form>
      <df-accordion-selectable [itemHeadingLevel]="3" addon="icon" subtitleType="inline" [formField]="f">
        <df-accordion-item-selectable
          id="panel1"
          [value]="items[0].value"
          iconClass="fa-light fa-user"
          subtitle="Sub Simple"
        >
          <ng-template dfAccordionItemTitle>First</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item-selectable>
        <df-accordion-item-selectable
          id="panel2"
          [value]="items[1].value"
          iconClass="fa-light fa-user"
          subtitle="Sub Simple"
        >
          <ng-template dfAccordionItemTitle>Second</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item-selectable>
        <df-accordion-item-selectable
          id="panel3"
          [value]="items[2].value"
          [disabled]="true"
          iconClass="fa-light fa-user"
          subtitle="Sub Simple"
        >
          <ng-template dfAccordionItemTitle>Disabled</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item-selectable>
      </df-accordion-selectable>
    </form>
  `,
  imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle, FormField]
})
export class AccordionSelectableBasicWithSubtitlesRightWithIcon {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf
                moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod.
                Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda
                shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea
                proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim
                aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.`;

  readonly items = [
    { id: 'panel1', value: 'option1', disabled: false },
    { id: 'panel2', value: 'option2', disabled: false },
    { id: 'panel3', value: 'option3', disabled: true }
  ];
  readonly model = signal('');
  readonly f = form(this.model);
}
