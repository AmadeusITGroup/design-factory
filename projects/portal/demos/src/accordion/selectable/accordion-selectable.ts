import { Component } from '@angular/core';
import {
  DfAccordionItemBody,
  DfAccordionItemTitle,
  DfAccordionItemSelectable,
  DfAccordionSelectable
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-selectable',
  templateUrl: './accordion-selectable.html',
  imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionSelectable {}
