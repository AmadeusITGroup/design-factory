import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'df-demo-dropdown-split',
  templateUrl: './dropdown-split.html',
  imports: [DfButton, DfButtonGroup, DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class DfDemoDropdownSplit {}
