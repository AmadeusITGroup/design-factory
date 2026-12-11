import { DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle } from '@design-factory/angular/accordion';
import { Component } from '@angular/core';
// TODO(df-migration accordion.legacy-import): Legacy accordion import remains for second-pass verification. Remove it after confirming no legacy accordion APIs need it.
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edge-accordion',
  template: `
    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration accordion.pre-event): [human] Legacy show/hide pre-events were mapped to post-change outputs. Verify timing-sensitive behavior. -->
    <!-- TODO(df-migration accordion.event-conflict): [human] Pre-event and post-event handlers were combined on the same output. Verify timing-sensitive behavior. -->
    <df-accordion (itemShown)="beforeShow($event); afterShown($event)" itemHeadingLevel="3">
      <df-accordion-item id="event-item">
        <ng-template dfAccordionItemTitle>Event title</ng-template>
        <ng-template dfAccordionItemBody>Event body</ng-template>
      </df-accordion-item>
    </df-accordion>

    <!-- TODO(df-migration accordion.non-canonical-structure): [human] Accordion items do not use the canonical ngbAccordion header/body structure and were not migrated. -->
    <div ngbAccordion>
      <div ngbAccordionItem="custom-item">
        <h3 ngbAccordionHeader>
          <button ngbAccordionButton>Custom title</button>
        </h3>
        <section>Custom body</section>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule, DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class EdgeAccordionComponent {
  beforeShow(id: string) {}
  afterShown(id: string) {}
}
