import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-loose-structure-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group [formField]="choice">
      <df-radio value="first" id="first">First</df-radio>
      <df-radio value="second" id="second">Second</df-radio>
      <span class="fa-info-circle" [ngbPopover]="popContent"></span>
    </df-radio-group>
  `,
  imports: [FormField, NgbPopover, DfRadio, DfRadioGroup]
})
export class LooseStructureRadioComponent {
  choice = form(signal('first'));
  popContent = 'Additional information about the second option.';
}
