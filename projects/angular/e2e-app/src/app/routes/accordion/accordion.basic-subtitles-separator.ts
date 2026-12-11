import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  template: `
    <div style="display: flex; flex-direction: column; gap: 1.5rem">
      <df-accordion [itemHeadingLevel]="3" subtitleType="inline" [separator]="true">
        <df-accordion-item [expanded]="true" subtitle="Sub Simple">
          <ng-template dfAccordionItemTitle>Simple</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item>
        <df-accordion-item subtitle="Sub Focus">
          <ng-template dfAccordionItemTitle>Focus</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item>
      </df-accordion>

      <df-accordion [itemHeadingLevel]="3" subtitleType="block" [separator]="true">
        <df-accordion-item [expanded]="true" subtitle="Sub Simple">
          <ng-template dfAccordionItemTitle>Simple</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item>
        <df-accordion-item subtitle="Sub Focus">
          <ng-template dfAccordionItemTitle>Focus</ng-template>
          <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
        </df-accordion-item>
      </df-accordion>
    </div>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class AccordionBasicSubtitlesSeparator {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.`;
}
