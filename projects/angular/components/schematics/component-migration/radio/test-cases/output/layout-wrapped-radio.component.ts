import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout-wrapped-radio',
  template: `
    <div class="radio-options">
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
      <df-radio-group formControlName="choice">
      <div class="mt-2">
        <df-radio value="first" class="col-sm-3 fw-500">First</df-radio>
      </div>
      <div class="mt-2">
        <df-radio value="second" class="col-sm-3 fw-500">Second</df-radio>
      </div>
      <div class="mt-2">
          <df-radio value="third">Third</df-radio>
      </div>
      <div class="mt-2">
          <df-radio value="fourth">Fourth</df-radio>
      </div>
      </df-radio-group>
    </div>
  `,
  imports: [ReactiveFormsModule, DfRadio, DfRadioGroup]
})
export class LayoutWrappedRadioComponent {
  choice = new FormControl('first');
}
