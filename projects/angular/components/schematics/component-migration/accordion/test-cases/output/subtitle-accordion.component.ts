import { DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle } from '@design-factory/angular/accordion';
import { Component } from '@angular/core';

@Component({
  selector: 'app-subtitle-accordion',
  template: `
    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <df-accordion itemHeadingLevel="3" separator subtitleType="inline">
      <df-accordion-item expanded="true" subtitle="Sub Simple">
        <ng-template dfAccordionItemTitle>Simple</ng-template>
        <ng-template dfAccordionItemBody>Simple body</ng-template>
      </df-accordion-item>
    </df-accordion>

    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <df-accordion itemHeadingLevel="3" addon="number" subtitleType="block">
      <df-accordion-item number="01" subtitle="Sub Numbered">
        <ng-template dfAccordionItemTitle>Numbered</ng-template>
        <ng-template dfAccordionItemBody>Numbered body</ng-template>
      </df-accordion-item>
    </df-accordion>

    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <df-accordion itemHeadingLevel="3">
      <!-- TODO(df-migration accordion.subtitle): [human] Legacy .df-subtitle markup was preserved because the subtitle content is complex. Convert it to the item subtitle input manually. -->
      <df-accordion-item>
        <ng-template dfAccordionItemTitle>
          <span>Complex</span>
                      <div class="df-subtitle">
                        <span>Nested subtitle</span>
                      </div>
        </ng-template>
        <ng-template dfAccordionItemBody>Complex subtitle body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class SubtitleAccordionComponent {}
