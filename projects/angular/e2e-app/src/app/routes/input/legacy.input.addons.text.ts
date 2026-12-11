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
    <form class="form p-3 d-flex flex-column gap-5">
      <div>
        <label for="input-id" class="form-label">Your vanity URL</label>
        <div class="input-group">
          <span class="input-group-text" id="inputgroup-basic-label-append">https://example.com/users/</span>
          <input
            type="text"
            class="form-control"
            id="input-id"
            placeholder="Type an input"
            aria-describedby="inputgroup-basic-label-append"
            [formField]="form"
          />
        </div>
      </div>
      <div>
        <label for="input-id-end" class="form-label">Your vanity URL</label>
        <div class="input-group">
          <input type="text" class="form-control" id="input-id-end" placeholder="Type an input" [formField]="form" />
          <span class="input-group-text" aria-hidden="true">&#64;</span>
        </div>
      </div>
    </form>
  `
})
export class LegacyInputAddonsText {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
