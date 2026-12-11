import { Component } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'app-canonical-accordion',
  styles: '.accordion-button::after { color: red; }',
  styleUrl: './canonical-accordion.component.scss',
  template: `
    <div
      #acc="ngbAccordion"
      ngbAccordion
      class="df-accordion-sm df-accordion-withsep mb-3"
      [destroyOnHide]="false"
      [animation]="animated"
      [closeOthers]="true"
      (shown)="shown($event)"
      (hidden)="hidden($event)"
    >
      <div #first="ngbAccordionItem" ngbAccordionItem="first" [collapsed]="false" [disabled]="disabled">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton i18n="@@firstTitle">First title</button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>
              <p>First body</p>
            </ng-template>
          </div>
        </div>
      </div>
      <div [ngbAccordionItem]="secondId" [collapsed]="isSecondCollapsed" (hide)="onSecondHide()">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>
            Second title
            <span class="ms-4 df-subtitle">Second subtitle</span>
          </button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Second body</ng-template>
          </div>
        </div>
      </div>
    </div>

    <div ngbAccordion class="df-accordion-lg df-accordion-reverse">
      <div ngbAccordionItem id="static-id" collapsed="true">
        <div ngbAccordionHeader aria-level="4">
          <button ngbAccordionButton>Third title</button>
        </div>
        <div ngbAccordionBody>
          <ng-template>Third body</ng-template>
        </div>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule]
})
export class CanonicalAccordionComponent {
  animated = true;
  disabled = false;
  secondId = 'second';
  isSecondCollapsed = true;

  shown(id: string) {}
  hidden(id: string) {}
  onSecondHide() {}
}
