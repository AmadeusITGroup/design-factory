import { DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle } from '@design-factory/angular/accordion';
import { Component } from '@angular/core';

@Component({
  selector: 'app-canonical-accordion',
  styles: '/* TODO(df-migration accordion.style): [human] Legacy accordion selector uses .accordion-button. Review the style mapping in .df-migration/accordion/guide.md. */ .accordion-button::after { color: red; }',
  styleUrl: './canonical-accordion.component.scss',
  template: `
    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration accordion.custom-classes): Custom accordion classes were preserved. Verify that they still target the new DOM structure. -->
    <!-- TODO(df-migration accordion.programmatic-api): [human] Template reference export was removed. Verify programmatic calls because the new API returns promises. -->
    <df-accordion #acc class="mb-3" [itemDestroyOnHide]="false" [animated]="animated" [closeOthers]="true" (itemShown)="shown($event)" (itemHidden)="hidden($event)" itemHeadingLevel="3" size="sm" separator subtitleType="inline">
      <!-- TODO(df-migration accordion.programmatic-api): [human] Item template reference export was removed. Verify programmatic calls because the new API returns promises. -->
      <df-accordion-item #first id="first" expanded="true" [disabled]="disabled">
        <ng-template dfAccordionItemTitle>First title</ng-template>
        <ng-template dfAccordionItemBody><p>First body</p></ng-template>
      </df-accordion-item>
      <!-- TODO(df-migration accordion.dynamic-collapsed): Dynamic collapsed state was inverted to expanded. Verify the expression still matches the intended state. -->
      <!-- TODO(df-migration accordion.pre-event): [human] Legacy hide pre-event was mapped to hidden. Verify the behavior because the new output fires after collapse. -->
      <df-accordion-item [id]="secondId" [expanded]="!(isSecondCollapsed)" (hidden)="onSecondHide()" subtitle="Second subtitle">
        <ng-template dfAccordionItemTitle>Second title</ng-template>
        <ng-template dfAccordionItemBody>Second body</ng-template>
      </df-accordion-item>
    </df-accordion>

    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <df-accordion itemHeadingLevel="4" size="lg" arrowPosition="start">
      <df-accordion-item id="static-id" expanded="false">
        <ng-template dfAccordionItemTitle>Third title</ng-template>
        <ng-template dfAccordionItemBody>Third body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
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
