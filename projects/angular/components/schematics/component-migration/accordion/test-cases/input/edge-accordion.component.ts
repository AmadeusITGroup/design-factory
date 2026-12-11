import { Component } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edge-accordion',
  template: `
    <div ngbAccordion (show)="beforeShow($event)" (shown)="afterShown($event)">
      <div ngbAccordionItem="event-item">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>Event title</button>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Event body</ng-template>
          </div>
        </div>
      </div>
    </div>

    <div ngbAccordion>
      <div ngbAccordionItem="custom-item">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>Custom title</button>
        </h3>
        <section>Custom body</section>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule]
})
export class EdgeAccordionComponent {
  beforeShow(id: string) {}
  afterShown(id: string) {}
}
