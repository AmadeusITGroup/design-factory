import { Component } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownAnchor,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-dropdown-deprecated-manual',
  templateUrl: './dropdown-manual.html',
  imports: [NgbDropdown, NgbDropdownAnchor, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdDropdownManual {}
