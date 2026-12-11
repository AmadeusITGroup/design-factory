import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-basic',
  templateUrl: './accordion-basic.html',
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionBasic {}
