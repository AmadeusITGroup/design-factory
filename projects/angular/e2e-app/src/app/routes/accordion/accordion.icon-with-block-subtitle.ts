import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  template: `
    <!-- Icon addon with a block subtitle: the addon must stay vertically centered
         on the title line (regression guard for the grid row height). -->
    <df-accordion [itemHeadingLevel]="3" addon="icon" subtitleType="block">
      <df-accordion-item [expanded]="true" iconClass="fa-light fa-home" subtitle="Additional info about first item">
        <ng-template dfAccordionItemTitle>First item</ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item>
      <df-accordion-item iconClass="fa-light fa-user" subtitle="Additional info about second item">
        <ng-template dfAccordionItemTitle>Second item</ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class AccordionIconWithBlockSubtitle {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.`;
}
