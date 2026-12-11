import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, minLength, provideSignalFormsConfig, readonly } from '@angular/forms/signals';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  imports: [FormField, NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle],
  providers: [
    provideSignalFormsConfig({
      classes: {
        'is-invalid': ({ state }) => state().invalid() && state().touched()
      }
    })
  ],
  template: `
    <form class="form p-3 d-flex flex-column gap-5">
      <div class="input-group" ngbDropdown>
        <button type="button" class="btn btn-primary" ngbDropdownToggle id="dropdown-toggle" aria-label="Dropdown">
          Dropdown
        </button>
        <div ngbDropdownMenu>
          @for (label of options; track label) {
            <button type="button" ngbDropdownItem>{{ label }}</button>
          }
        </div>
        <input
          type="text"
          id="input-id"
          class="form-control"
          aria-label="Example text with dropdown button"
          [formField]="form"
        />
      </div>
      <div class="input-group" ngbDropdown>
        <input type="text" class="form-control" aria-label="Example text with dropdown button" [formField]="form" />
        <button type="button" class="btn btn-outline-primary" ngbDropdownToggle aria-label="Dropdown">Dropdown</button>
        <div ngbDropdownMenu>
          @for (label of options; track label) {
            <button type="button" ngbDropdownItem>{{ label }}</button>
          }
        </div>
      </div>
    </form>
  `
})
export class LegacyInputAddonsDropdown {
  readonly options = ['Action 1', 'Another action', 'Something else is here'];

  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
    minLength(schemaPath, 3);
  });
}
