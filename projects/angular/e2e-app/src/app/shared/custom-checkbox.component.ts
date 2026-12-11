import { Component, model } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';

let idCount = 0;

@Component({
  selector: 'app-custom-checkbox',
  template: `
    <input
      type="checkbox"
      [checked]="checked()"
      [attr.aria-required]="requiredApplied()"
      [attr.aria-invalid]="touchedInvalid()"
      [attr.aria-labelledby]="associatedLabelId() ?? checkboxContentId"
      [attr.aria-describedby]="associatedLabelId() ? checkboxContentId : null"
    />
    <div [id]="checkboxContentId">
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: var(--df-spacing-2);
      cursor: pointer;
    }
    input {
      cursor: pointer;
    }
    .checkbox-lg {
      font-size: var(--df-typo-sizing-large);
    }
  `,
  host: {
    '(click)': 'checked.update(v => !v)',
    '[class.checkbox-lg]': 'sizeApplied() === "lg"',
    '[attr.id]': 'null'
  },
  providers: [{ provide: DfFormFieldControl, useExisting: CustomCheckboxComponent }]
})
export class CustomCheckboxComponent extends DfSizeableFormFieldControl implements FormCheckboxControl {
  readonly checked = model(false);

  readonly checkboxContentId = `custom-checkbox-${++idCount}`;
}
