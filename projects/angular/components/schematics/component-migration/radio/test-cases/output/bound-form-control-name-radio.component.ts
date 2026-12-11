import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bound-form-control-name-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group [formControlName]="RADIO_CONTROLS[&quot;choice&quot;]">
      <df-radio value="one">One</df-radio>
      <df-radio value="two">Two</df-radio>
    </df-radio-group>
  `,
  imports: [ReactiveFormsModule, DfRadio, DfRadioGroup]
})
export class BoundFormControlNameRadioComponent {
  readonly RADIO_CONTROLS = { choice: 'choice' };
}
