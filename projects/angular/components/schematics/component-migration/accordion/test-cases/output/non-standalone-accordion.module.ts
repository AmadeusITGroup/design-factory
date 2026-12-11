import { DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle } from '@design-factory/angular/accordion';
import { NgModule } from '@angular/core';
import { NonStandaloneAccordionComponent } from './non-standalone-accordion.component';

@NgModule({
  declarations: [NonStandaloneAccordionComponent],
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle],
  exports: [NonStandaloneAccordionComponent]
})
export class NonStandaloneAccordionModule {}
