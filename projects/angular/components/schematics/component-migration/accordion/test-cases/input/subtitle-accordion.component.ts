import { Component } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'app-subtitle-accordion',
  template: `
    <div ngbAccordion class="df-withsubtitle df-accordion-withsep">
      <div ngbAccordionItem [collapsed]="false">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>
            <div class="flex-grow-1">Simple</div>
            <div class="me-4 df-subtitle">Sub Simple</div>
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Simple body</ng-template>
          </div>
        </div>
      </div>
    </div>

    <div ngbAccordion class="df-withsubtitle">
      <div ngbAccordionItem>
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>
            <div class="d-flex align-items-center">
              <span class="me-1 df-accordion-number">01.</span>
              <div>
                <div class="mb-2">Numbered</div>
                <div class="df-subtitle">Sub Numbered</div>
              </div>
            </div>
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Numbered body</ng-template>
          </div>
        </div>
      </div>
    </div>

    <div ngbAccordion class="df-withsubtitle">
      <div ngbAccordionItem>
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>
            <span>Complex</span>
            <div class="df-subtitle">
              <span>Nested subtitle</span>
            </div>
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Complex subtitle body</ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule]
})
export class SubtitleAccordionComponent {}
