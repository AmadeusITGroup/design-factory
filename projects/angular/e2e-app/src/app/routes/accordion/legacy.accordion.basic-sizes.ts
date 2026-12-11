import { Component } from '@angular/core';
import {
  NgbAccordionBody,
  NgbAccordionButton,
  NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  template: `
    <div class="d-flex flex-column gap-4">
      @for (size of accordionSizes; track size) {
        <div ngbAccordion [class]="size">
          <div ngbAccordionItem [collapsed]="false">
            <h3 ngbAccordionHeader>
              <button ngbAccordionButton>Simple</button>
            </h3>
            <div ngbAccordionCollapse>
              <div ngbAccordionBody>
                <ng-template>{{ BODY }}</ng-template>
              </div>
            </div>
          </div>
          <div ngbAccordionItem>
            <h3 ngbAccordionHeader>
              <button ngbAccordionButton>Focus</button>
            </h3>
            <div ngbAccordionCollapse>
              <div ngbAccordionBody>
                <ng-template> {{ BODY }}</ng-template>
              </div>
            </div>
          </div>
          <div [disabled]="true" ngbAccordionItem>
            <h3 ngbAccordionHeader>
              <button ngbAccordionButton>Disabled</button>
            </h3>
            <div ngbAccordionCollapse>
              <div ngbAccordionBody>
                <ng-template> {{ BODY }}</ng-template>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule
  ]
})
export class LegacyAccordionBasicSizes {
  readonly accordionSizes = ['df-accordion-sm', '', 'df-accordion-lg'];
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.`;
}
