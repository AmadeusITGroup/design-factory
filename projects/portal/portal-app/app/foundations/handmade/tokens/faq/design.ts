import { Component } from '@angular/core';
import { FAQ_DESIGN } from './faq.html';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-design-tokens-design-faq',
  template: `
    <p>Here is some questions you might have encountered while using Design Tokens:</p>
    <df-accordion itemHeadingLevel="3">
      @for (qa of designQA; track $index) {
        <df-accordion-item>
          <ng-template dfAccordionItemTitle>
            {{ qa.question }}
          </ng-template>
          <ng-template dfAccordionItemBody>
            <div [innerHTML]="qa.answer"></div>
          </ng-template>
        </df-accordion-item>
      }
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemTitle, DfAccordionItemBody]
})
export class DfdDesignFAQ {
  readonly designQA = FAQ_DESIGN;
}
