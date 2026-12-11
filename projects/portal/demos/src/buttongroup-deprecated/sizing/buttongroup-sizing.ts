import { Component } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-buttongroup-deprecated-sizing',
  templateUrl: './buttongroup-sizing.html',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdButtongroupsSizes {
  readonly horizontal = ['Left', 'Middle', 'Right'];
  readonly vertical = ['Top', 'Middle', 'Bottom'];
}
