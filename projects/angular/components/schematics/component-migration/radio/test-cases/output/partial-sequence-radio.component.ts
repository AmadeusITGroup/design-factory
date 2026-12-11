import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-partial-sequence-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group formControlName="choice">
      <df-radio value="first">First</df-radio>
    <div class="col-4">
        <df-radio value="second">Second</df-radio>
        <span class="fa-info-circle">Info</span>
    </div>
    </df-radio-group>
  `,
  imports: [ReactiveFormsModule, DfRadio, DfRadioGroup]
})
export class PartialSequenceRadioComponent {}
