import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, minLength, readonly } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfIcon } from '@design-factory/angular/icon';
import { DfInput, DfInputClear, DfInputGroup } from '@design-factory/angular/input';

@Component({
  imports: [FormField, DfInputClear, DfFormField, DfLabel, DfInput, DfInputGroup, DfInputClear, DfIcon],
  template: `
    <form class="form-layout">
      <df-form-field>
        <df-label>Label</df-label>
        <df-input-group>
          <df-icon class="fal fa-search" />
          <input type="search" id="input-id" [formField]="form" placeholder="Placeholder" dfInput />
          <df-input-clear />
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
export class InputBasic {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
