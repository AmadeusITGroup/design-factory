import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  selector: 'app-no-form-binding-radio',
  template: `
    <form class="form-sm">
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <!-- TODO(df-migration radio.no-form-binding): [human] This radio group has no reactive value source to hoist. The schematic created an unbound group; add a form binding manually if these options should be controlled by a form. -->
      <df-form-field aria-labelledby="sizes-group" size="sm">
        <df-label id="sizes-group">Sizes demo</df-label>
        <df-radio-group value="a">
          <df-radio value="a" id="sizes-a">Option A</df-radio>
          <df-radio value="b" id="sizes-b">Option B</df-radio>
        </df-radio-group>
      </df-form-field>
    </form>
  `,
  imports: [DfRadio, DfRadioGroup, DfFormField, DfLabel]
})
export class NoFormBindingRadioComponent {}
