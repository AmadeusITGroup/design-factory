import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
// TODO(df-migration dropdown.programmatic-api): [human] Dropdown TypeScript references were migrated to DfDropdown. Verify open, close, toggle, isOpen, ViewChild, and ViewChildren behavior manually.
import { Component, ViewChild, ViewChildren, QueryList, viewChild } from '@angular/core';

@Component({
  selector: 'app-programmatic-dropdown',
  template: `
    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration dropdown.programmatic-api): [human] Programmatic NgbDropdown API usage was not migrated. Replace open, close, toggle, isOpen, ViewChild, ViewChildren, and template-reference usage with the new API manually. -->
    <div>
      <button [dfDropdownToggle]="dropdown">Programmatic</button>
      <df-dropdown #dropdown>
        <button dfDropdownItem (click)="dropdown.close()">Close</button>
      </df-dropdown>
    </div>
  `,
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class ProgrammaticDropdownComponent {
  @ViewChild(DfDropdown) dropdownByType?: DfDropdown;
  @ViewChild('dropdown') dropdownByRef?: DfDropdown;
  @ViewChildren(DfDropdown) dropdowns?: QueryList<DfDropdown>;
  readonly dropdownSignal = viewChild<DfDropdown>('dropdown');

  closeDropdown(dropdown: DfDropdown) {
    dropdown.close();
  }
}
