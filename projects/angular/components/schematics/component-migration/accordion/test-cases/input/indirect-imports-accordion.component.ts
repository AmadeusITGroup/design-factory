import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export const AdvancedAccordionImports = [CommonModule];

@Component({
  selector: 'app-indirect-imports-accordion',
  template: `
    <div ngbAccordion>
      <div ngbAccordionItem="indirect">
        <h4 ngbAccordionHeader>
          <button ngbAccordionButton>Indirect title</button>
        </h4>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template>Indirect body</ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: AdvancedAccordionImports
})
export class IndirectImportsAccordionComponent {}
