import { Component, inject } from '@angular/core';
import {
  NgbDropdownConfig,
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-dropdown-deprecated-config',
  templateUrl: './dropdown-config.html',
  providers: [NgbDropdownConfig],
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdDropdownConfig {
  constructor() {
    // customize default values of dropdowns used by this component tree
    const config = inject(NgbDropdownConfig);
    config.placement = 'top-left';
    config.autoClose = false;
  }
}
