import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="module-group">
      <df-label id="module-group">Module radios</df-label>
      <df-radio-group [formControl]="control">
        <df-radio value="a" id="module-a">Option A</df-radio>
        <df-radio value="b" id="module-b">Option B</df-radio>
      </df-radio-group>
    </df-form-field>
  `,
  standalone: false
})
export class NonStandaloneRadioComponent {
  control = { value: 'a' };
}
