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
    <!-- Interactive item with a block subtitle: the subtitle must render stacked
         under the title (block), not beside it (inline). -->
    <df-accordion [itemHeadingLevel]="3" subtitleType="block">
      <df-accordion-item-interactive [expanded]="true" subtitle="Additional info about first item">
        <ng-template dfAccordionItemTitle>First item</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button dfButton appearance="outline">Button label</button>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
      <df-accordion-item-interactive subtitle="Additional info about second item">
        <ng-template dfAccordionItemTitle>Second item</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button dfButton appearance="outline">Button label</button>
        </ng-template>
        <ng-template dfAccordionItemBody>{{ BODY }}</ng-template>
      </df-accordion-item-interactive>
    </df-accordion>
  `,
  imports: [
    DfAccordion,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfButton
  ]
})
export class AccordionInteractiveWithBlockSubtitle {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.`;
}
