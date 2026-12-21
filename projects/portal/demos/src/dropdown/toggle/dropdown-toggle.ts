import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-dropdown-toggle',
  templateUrl: './dropdown-toggle.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle, DfIcon]
})
export class DfDemoDropdownToggle {}
