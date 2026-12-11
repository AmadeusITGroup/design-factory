import { Component } from '@angular/core';
import {
  NgbAccordionBody,
  NgbAccordionButton,
  NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  template: `
    <div ngbAccordion class="df-accordion-reverse" [closeOthers]="true">
      <div [collapsed]="false" ngbAccordionItem>
        <h3 ngbAccordionHeader>
          <button class="d-flex align-items-center" ngbAccordionButton>
            <span class="fa-light fa-user me-3"></span>
            <span>First</span>
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>{{ BODY }}</ng-template>
          </div>
        </div>
      </div>
      <div ngbAccordionItem>
        <h3 ngbAccordionHeader>
          <button class="d-flex align-items-center" ngbAccordionButton>
            <span class="fa-light fa-star me-3"></span>
            <span>Second</span>
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template> {{ BODY }}</ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class LegacyAccordionBasicLeftArrowWithIconCloseOthers {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.`;
}
