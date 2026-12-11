import { Component, signal } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-dropdown-deprecated-sizes',
  templateUrl: './dropdown-sizes.html',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdDropdownSizes {
  readonly options = ['Action 1', 'Another action', 'Something else is here'];
  readonly dropdownSelected = signal<number[]>([]);

  dropdownSelect(dropdownId: number, id: number) {
    this.dropdownSelected.update((selected) => {
      selected[dropdownId] = id;
      return selected;
    });
  }

  reset() {
    this.dropdownSelected.set([]);
  }
}
