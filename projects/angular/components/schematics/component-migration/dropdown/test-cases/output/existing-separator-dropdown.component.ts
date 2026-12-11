import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfSeparator } from '@design-factory/angular/separator';
import { Component } from '@angular/core';

@Component({
  selector: 'app-existing-separator-dropdown',
  template: `
    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu">Actions</button>
      <df-dropdown #dropdownMenu>
        <button dfDropdownItem>First</button>
        <df-separator />
        <button dfDropdownItem>Second</button>
      </df-dropdown>
    </div>
  `,
  imports: [DfSeparator, DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class ExistingSeparatorDropdownComponent {}
