import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-static',
  templateUrl: './accordion-static.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionStatic {}
