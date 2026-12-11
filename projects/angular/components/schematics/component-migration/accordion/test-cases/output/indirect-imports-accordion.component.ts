import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export const AdvancedAccordionImports = [CommonModule];

@Component({
  selector: 'app-indirect-imports-accordion',
  template: `
    <!-- TODO(df-migration accordion.review): This accordion was migrated automatically. Verify behavior and visual appearance. -->
    <df-accordion itemHeadingLevel="4">
      <df-accordion-item id="indirect">
        <ng-template dfAccordionItemTitle>Indirect title</ng-template>
        <ng-template dfAccordionItemBody>Indirect body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  // TODO(df-migration accordion.indirect-component-imports): Component imports use an indirect value. Add the required DF accordion imports after verifying its shape.
  imports: AdvancedAccordionImports
})
export class IndirectImportsAccordionComponent {}
