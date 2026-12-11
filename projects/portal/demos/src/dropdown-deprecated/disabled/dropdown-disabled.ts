import { Component } from '@angular/core';
import { NgbDropdown, NgbDropdownToggle, NgbDropdownMenu } from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-dropdown-deprecated-disabled',
  templateUrl: './dropdown-disabled.html',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu]
})
export class NgbdDropdownDisabled {}
