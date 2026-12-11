import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'df-demo-dropdown-toggle',
  templateUrl: './dropdown-toggle.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class DfDemoDropdownToggle {}
