import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, minLength, readonly } from '@angular/forms/signals';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfAddonEnd, DfAddonStart, DfInput, DfInputGroup } from '@design-factory/angular/input';

@Component({
  imports: [
    FormField,
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownToggle,
    DfInput,
    DfInputGroup,
    DfAddonStart,
    DfAddonEnd
  ],
  template: `
    <form class="form-layout">
      <df-input-group>
        <button dfAddonStart [dfDropdownToggle]="inputDropdown1" id="dropdown-toggle">Dropdown</button>
        <df-dropdown dfAddonStart #inputDropdown1>
          @for (label of options; track label) {
            <button dfDropdownItem>{{ label }}</button>
          }
        </df-dropdown>
        <input type="text" id="input-id" dfInput aria-label="Example text with dropdown button" [formField]="form" />
      </df-input-group>
      <df-input-group>
        <input type="text" dfInput aria-label="Example text with dropdown button" [formField]="form" />
        <df-dropdown dfAddonEnd #inputDropdown2>
          @for (label of options; track label) {
            <button dfDropdownItem>{{ label }}</button>
          }
        </df-dropdown>
        <button dfAddonEnd [dfDropdownToggle]="inputDropdown2" appearance="outline">Dropdown</button>
      </df-input-group>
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
export class InputAddonsDropdown {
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
