import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import type { DfDropdownSize } from '@design-factory/angular/dropdown';

interface DropdownSizeDemo {
  label: string;
  size: DfDropdownSize;
}

@Component({
  selector: 'df-demo-dropdown-sizes',
  templateUrl: './dropdown-sizes.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class DfDemoDropdownSizes {
  readonly sizes: DropdownSizeDemo[] = [
    { label: 'Small', size: 'sm' },
    { label: 'Default', size: 'md' },
    { label: 'Large', size: 'lg' }
  ];
}
