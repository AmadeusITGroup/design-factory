import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, minLength, readonly } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfTextArea } from '@design-factory/angular/input';

@Component({
  imports: [FormField, DfFormField, DfLabel, DfTextArea],
  template: `
    <form class="form-layout">
      <df-form-field size="sm">
        <df-label>Small</df-label>
        <textarea
          dfTextArea
          [formField]="form"
          id="textarea-id-sm"
          rows="3"
          placeholder="Tell us what you think"
        ></textarea>
      </df-form-field>
      <df-form-field>
        <df-label>Default</df-label>
        <textarea
          dfTextArea
          [formField]="form"
          id="textarea-id"
          rows="3"
          placeholder="Tell us what you think"
        ></textarea>
      </df-form-field>
      <df-form-field size="lg">
        <df-label>Large</df-label>
        <textarea
          dfTextArea
          [formField]="form"
          id="textarea-id-lg"
          rows="3"
          placeholder="Tell us what you think"
        ></textarea>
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
export class TextAreaSizes {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
