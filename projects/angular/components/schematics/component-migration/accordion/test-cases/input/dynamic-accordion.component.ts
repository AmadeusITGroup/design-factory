import { Component } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'app-dynamic-accordion',
  template: `
    <div ngbAccordion [ngClass]="accordionClasses">
      <div ngbAccordionItem collapsed="maybe">
        <div ngbAccordionHeader>
          <button ngbAccordionButton>Dynamic title</button>
        </div>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Dynamic body</ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule]
})
export class DynamicAccordionComponent {
  accordionClasses = ['custom-accordion'];
}
