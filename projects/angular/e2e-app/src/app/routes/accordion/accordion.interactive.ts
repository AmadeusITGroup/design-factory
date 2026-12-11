import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';

@Component({
  template: `
    <df-accordion itemHeadingLevel="3">
      <df-accordion-item-interactive expanded="true" number="1">
        <ng-template dfAccordionItemTitle>Simple</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button dfButton appearance="outline">Button label</button>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
      <df-accordion-item-interactive number="3">
        <ng-template dfAccordionItemTitle>Second</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button dfButton appearance="outline">Button label</button>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
      <df-accordion-item-interactive number="2" disabled="true">
        <ng-template dfAccordionItemTitle>Disabled</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button dfButton appearance="outline" disabled>Button label</button>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
    </df-accordion>
  `,
  imports: [
    DfAccordion,
    DfAccordionItemTitle,
    DfAccordionItemBody,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfButton
  ]
})
export class AccordionInteractive {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.`;
}
