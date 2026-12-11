import { booleanAttribute, Component, input } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfOption, DfOptionGroup } from '@design-factory/angular/select';

@Component({
  imports: [DfFormField, DfLabel, DfMultiSelect, DfOption, DfOptionGroup],
  template: `
    <div class="select-example">
      <df-form-field>
        <df-label>Grouped cities</df-label>
        <df-multi-select [selectableGroups]="selectableGroups()" placeholder="Select cities" clearable>
          <df-option-group label="French Riviera">
            <df-option value="biot">Biot</df-option>
            <df-option value="nice">Nice</df-option>
            <df-option value="antibes" disabled>Antibes</df-option>
          </df-option-group>
          <df-option-group label="Other cities">
            <df-option value="cannes">Cannes</df-option>
            <df-option value="grasse">Grasse</df-option>
          </df-option-group>
        </df-multi-select>
      </df-form-field>
    </div>
  `,
  styles: `
    .select-example {
      padding: var(--df-spacing-3);
    }

    df-form-field {
      width: 320px;
      max-width: 100%;
    }
  `
})
export class SelectMultiGrouped {
  readonly selectableGroups = input(false, { transform: booleanAttribute });
}
