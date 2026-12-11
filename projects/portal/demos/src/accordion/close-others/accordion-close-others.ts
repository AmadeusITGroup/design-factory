import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-close-others',
  templateUrl: './accordion-close-others.html',
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionCloseOthers {}
