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
      <label for="input-id" class="form-label">Label</label>
      <div class="input-group">
        <div class="input-group-prepend" (click)="!disabled() && searchInput.focus()" aria-hidden="true">
          <span class="input-group-text fa-light fa-search"></span>
        </div>
        <input
          type="search"
          id="input-id"
          [formField]="form"
          class="form-control df-input-withicon"
          placeholder="Placeholder"
          #searchInput
        />
        <div class="input-group-append" [class.df-is-empty]="model() === ''">
          <button
            class="input-group-text fa-light fa-times"
            (click)="model.set(''); searchInput.focus()"
            aria-label="Clear input"
            [disabled]="readonly() || disabled()"
          ></button>
        </div>
      </div>
    </form>
  `
})
export class LegacyInputBasic {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
