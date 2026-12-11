import { Component, signal } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  template: `
    <df-accordion itemHeadingLevel="3" arrowPosition="start">
      <df-accordion-item-interactive expanded="true">
        <ng-template dfAccordionItemTitle>Simple</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <df-toggle [(checked)]="basicToggle1" aria-label="Simple">{{ basicToggle1() ? 'On' : 'Off' }}</df-toggle>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
      <df-accordion-item-interactive>
        <ng-template dfAccordionItemTitle>Second</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <df-toggle [(checked)]="basicToggle2" aria-label="Second">{{ basicToggle2() ? 'On' : 'Off' }}</df-toggle>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
      <df-accordion-item-interactive>
        <ng-template dfAccordionItemTitle>Disabled</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <df-toggle [(checked)]="basicToggle3" aria-label="Disabled" disabled>
            {{ basicToggle3() ? 'On' : 'Off' }}
          </df-toggle>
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
    DfToggle
  ]
})
export class AccordionInteractiveToggle {
  readonly basicToggle1 = signal(false);
  readonly basicToggle2 = signal(false);
  readonly basicToggle3 = signal(false);

  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.`;
}
