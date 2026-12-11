import { DfAddonEnd, DfAddonStart, DfInput, DfInputGroup } from '@design-factory/angular/input';
import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'app-portal-dropdown',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle, DfAddonEnd, DfAddonStart, DfInput, DfInputGroup],
  template: `
    <form class="row">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group class="mb-5">
        <button [dfDropdownToggle]="prefixMenu" dfAddonStart>Dropdown</button>
        <df-dropdown #prefixMenu (openedChange)="record($event)" [container]="'body'" dfAddonStart>
          @for (label of options; track label) {
            <button dfDropdownItem (click)="select(label)">{{ label }}</button>
          }
        </df-dropdown>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input type="text" aria-label="Example text with dropdown button"  dfInput/>
      </df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input type="text" aria-label="Example text with dropdown button"  dfInput/>
        <button [dfDropdownToggle]="suffixMenu" appearance="outline" type="button" [disabled]="disabled" dfAddonEnd>Dropdown</button>
        <df-dropdown #suffixMenu dfAddonEnd>
          @for (label of options; track label) {
            <button dfDropdownItem>{{ label }}</button>
          }
        </df-dropdown>
      </df-input-group>
    </form>
  `
})
export class PortalDropdownComponent {
  options = ['Action 1', 'Another action', 'Something else is here'];
  disabled = false;
  select(_label: string) {}
  record(_opened: boolean) {}
}
