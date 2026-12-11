import { DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle } from '@design-factory/angular/accordion';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-accordion',
  template: `
    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration accordion.dynamic-class): Dynamic accordion classes were preserved. Verify they do not depend on legacy accordion markup. -->
    <!-- TODO(df-migration accordion.heading-level): [human] itemHeadingLevel was set to 2 because legacy header levels were missing or inconsistent. -->
    <df-accordion [ngClass]="accordionClasses" itemHeadingLevel="2">
      <!-- TODO(df-migration accordion.dynamic-collapsed): [human] Static collapsed value was not a boolean literal. Verify the migrated expanded input manually. -->
      <df-accordion-item expanded="maybe">
        <ng-template dfAccordionItemTitle>Dynamic title</ng-template>
        <ng-template dfAccordionItemBody>Dynamic body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DynamicAccordionComponent {
  accordionClasses = ['custom-accordion'];
}
