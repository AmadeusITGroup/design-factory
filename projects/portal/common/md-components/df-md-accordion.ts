import { NgTemplateOutlet } from '@angular/common';
import { Component, contentChildren, input } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { MdAccordionItem } from './df-md-accordion-item';

@Component({
  selector: 'df-md-accordion',
  // Projected bodies use body-relative hydration paths invalidated by Angular's event-replay script insertion.
  host: { ngSkipHydration: 'true' },
  template: `
    <df-accordion [itemHeadingLevel]="headingLevel()" closeOthers>
      @for (item of items(); track item) {
        <df-accordion-item [expanded]="item.expanded()">
          <ng-template dfAccordionItemTitle>{{ item.title() }}</ng-template>
          <ng-template dfAccordionItemBody>
            <ng-container [ngTemplateOutlet]="item.body()" />
          </ng-template>
        </df-accordion-item>
      }
      <ng-content />
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemTitle, DfAccordionItemBody, NgTemplateOutlet]
})
export class MdAccordion {
  readonly headingLevel = input<1 | 2 | 3 | 4 | 5 | 6>(3);
  readonly items = contentChildren(MdAccordionItem);
}
