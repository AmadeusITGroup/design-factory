import { Component, input } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownSize, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  template: `
    <div id="container" style="padding: 0 100px 140px 0; display: inline-block;">
      <button [dfDropdownToggle]="menu" [size]="size()">Sized</button>
      <df-dropdown #menu [size]="size()" role="listbox">
        <button dfDropdownItem aria-selected="false">First item</button>
        <button dfDropdownItem aria-selected="false">Second item</button>
      </df-dropdown>
    </div>
  `,
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class DropdownSizes {
  readonly size = input<DfDropdownSize>('md');
}
