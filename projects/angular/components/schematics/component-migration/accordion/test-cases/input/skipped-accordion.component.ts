import { Component } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-skipped-accordion',
  template: `
    <div ngbAccordion class="df-accordion-radio form-check ps-0" role="radiogroup">
      <div ngbAccordionItem="radio-one">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>
            <input type="radio" formControlName="option" value="one" />
            Option one
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Radio body</ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule]
})
export class SkippedAccordionComponent {}
