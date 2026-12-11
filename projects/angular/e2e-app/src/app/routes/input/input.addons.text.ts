import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, minLength, readonly } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfAddonEnd, DfAddonStart, DfAddonText, DfInput, DfInputGroup } from '@design-factory/angular/input';

@Component({
  imports: [FormField, DfFormField, DfLabel, DfInput, DfInputGroup, DfAddonStart, DfAddonText, DfAddonEnd],
  template: `
    <form class="form-layout">
      <df-form-field>
        <df-label>Your vanity URL</df-label>
        <df-input-group>
          <df-addon-text dfAddonStart id="inputgroup-basic-label-append">https://example.com/users/</df-addon-text>
          <input
            dfInput
            id="input-id"
            placeholder="Type an input"
            [formField]="form"
            aria-describedby="inputgroup-basic-label-append"
          />
        </df-input-group>
      </df-form-field>
      <df-form-field>
        <df-label>Your vanity URL</df-label>
        <df-input-group>
          <input
            dfInput
            id="input-id-end"
            placeholder="Type an input"
            [formField]="form"
            aria-describedby="inputgroup-basic-label-append-end"
          />
          <df-addon-text dfAddonEnd id="inputgroup-basic-label-append-end" aria-hidden="true">&#64;</df-addon-text>
        </df-input-group>
      </df-form-field>
    </form>
  `,
  styles: `
    .form-layout {
      display: flex;
      flex-direction: column;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-3);
    }
  `
})
export class InputAddonsText {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
