import { Component } from '@angular/core';
import { FAQ_DEV } from './faq.html';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-design-tokens-dev-faq',
  template: `
    <df-accordion itemHeadingLevel="3">
      @for (qa of devQA; track $index) {
        <df-accordion-item>
          <ng-template dfAccordionItemTitle>{{ qa.question }}</ng-template>
          <ng-template dfAccordionItemBody>
            <div [innerHTML]="qa.answer"></div>
          </ng-template>
        </df-accordion-item>
      }
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfdDevFAQ {
  readonly devQA = FAQ_DEV;
}
