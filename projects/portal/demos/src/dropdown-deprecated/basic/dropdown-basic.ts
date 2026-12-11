import { Component, signal } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-dropdown-deprecated-basic',
  templateUrl: './dropdown-basic.html',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdDropdownBasic {
  readonly options = ['Action 1', 'Another action', 'Something else is here', 'Disabled'];
  readonly dropdownSelected = [signal(-1), signal(-1), signal(-1), signal(-1)];

  dropdownSelect(dropdownId: number, id: number) {
    this.dropdownSelected[dropdownId].set(id);
  }
}
