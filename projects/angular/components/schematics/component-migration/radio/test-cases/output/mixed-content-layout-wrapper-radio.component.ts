import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-mixed-content-layout-wrapper-radio',
  template: `
    <div class="d-flex mt-3">
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
      <df-radio-group formControlName="choice">
        <df-radio value="first" class="col-4">First</df-radio>
      <div class="col-4">
          <df-radio value="second">Second</df-radio>
          <span class="fa-info-circle">Info</span>
      </div>
      </df-radio-group>
      <div class="col-4">
        <span>Extra content</span>
      </div>
    </div>
  `,
  imports: [ReactiveFormsModule, DfRadio, DfRadioGroup]
})
export class MixedContentLayoutWrapperRadioComponent {
  choice = new FormControl('first');
}
