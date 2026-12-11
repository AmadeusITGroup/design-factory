import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-accordion-programmatic-control',
  templateUrl: './accordion-programmatic-control.html',
  styles: `
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle, DfButton, DfSeparator]
})
export class DfDemoAccordionProgrammaticControl {}
