import { Component } from '@angular/core';
import {
  DfDropdown,
  DfDropdownItemButton,
  DfDropdownItemLink,
  DfDropdownToggle
} from '@design-factory/angular/dropdown';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-dropdown-basic',
  templateUrl: './dropdown-basic.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownItemLink, DfDropdownToggle, DfSeparator]
})
export class DfDemoDropdownBasic {}
