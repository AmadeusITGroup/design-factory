import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, minLength, provideSignalFormsConfig, readonly } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  providers: [
    provideSignalFormsConfig({
      classes: {
        'is-invalid': ({ state }) => state().invalid() && state().touched()
      }
    })
  ],
  template: `
    <form class="form p-3">
      <label for="textarea-id" class="form-label">Label</label>
      <textarea
        class="form-control"
        id="textarea-id"
        rows="3"
        placeholder="Tell us what you think"
        [formField]="form"
      ></textarea>
    </form>
  `
})
export class LegacyTextAreaBasic {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
