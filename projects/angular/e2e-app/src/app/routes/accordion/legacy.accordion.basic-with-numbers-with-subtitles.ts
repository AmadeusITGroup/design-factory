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
    <div class="d-flex flex-column gap-6">
      <div ngbAccordion class="df-withsubtitle">
        <div [collapsed]="false" ngbAccordionItem>
          <h3 ngbAccordionHeader>
            <button ngbAccordionButton>
              <span class="me-1 df-accordion-number">01.</span>
              <div class="flex-grow-1">Simple</div>
              <div class="me-4 df-subtitle">Sub Simple</div>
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
            <button ngbAccordionButton>
              <span class="me-1 df-accordion-number">02.</span>
              <div class="flex-grow-1">Focus</div>
              <div class="me-4 df-subtitle">Sub Focus</div>
            </button>
          </h3>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template> {{ BODY }}</ng-template>
            </div>
          </div>
        </div>
        <div ngbAccordionItem [disabled]="true">
          <h3 ngbAccordionHeader>
            <button ngbAccordionButton>
              <span class="me-1 df-accordion-number">03.</span>
              <div class="flex-grow-1">Disabled</div>
              <div class="me-4 df-subtitle">Sub Disabled</div>
            </button>
          </h3>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template> {{ BODY }}</ng-template>
            </div>
          </div>
        </div>
      </div>

      <div ngbAccordion class="df-withsubtitle">
        <div [collapsed]="false" ngbAccordionItem>
          <h3 ngbAccordionHeader>
            <button ngbAccordionButton>
              <div class="d-flex align-items-center">
                <span class="me-1 df-accordion-number">01.</span>
                <div>
                  <div class="mb-2">Simple</div>
                  <div class="df-subtitle">Sub Simple</div>
                </div>
              </div>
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
            <button ngbAccordionButton>
              <div class="d-flex align-items-center">
                <span class="me-1 df-accordion-number">02.</span>
                <div>
                  <div class="mb-2">Focus</div>
                  <div class="df-subtitle">Sub Focus</div>
                </div>
              </div>
            </button>
          </h3>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template> {{ BODY }}</ng-template>
            </div>
          </div>
        </div>
        <div ngbAccordionItem [disabled]="true">
          <h3 ngbAccordionHeader>
            <button ngbAccordionButton>
              <div class="d-flex align-items-center">
                <span class="me-1 df-accordion-number">03.</span>
                <div>
                  <div class="mb-2">Disabled</div>
                  <div class="df-subtitle">Sub Disabled</div>
                </div>
              </div>
            </button>
          </h3>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template> {{ BODY }}</ng-template>
            </div>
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
export class LegacyAccordionBasicWithNumbersWithSubtitles {
  readonly BODY = `Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.`;
}
