import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

const COMPONENT_IMPORTS = [FormField];

@Component({
  selector: 'app-indirect-imports-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="indirect-group">
      <df-label id="indirect-group">Indirect imports</df-label>
      <df-radio-group [formField]="field">
        <df-radio value="a" id="indirect-a">Option A</df-radio>
        <df-radio value="b" id="indirect-b">Option B</df-radio>
      </df-radio-group>
    </df-form-field>
  `,
  // TODO(df-migration radio.indirect-component-imports): Component imports use an indirect value. Add migrated radio symbols after verifying that imports shape.
  imports: COMPONENT_IMPORTS
})
export class IndirectImportsRadioComponent {
  field = form(signal('a'));
}
