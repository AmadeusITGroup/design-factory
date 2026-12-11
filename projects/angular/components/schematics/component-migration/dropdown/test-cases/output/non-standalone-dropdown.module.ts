import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { NgModule } from '@angular/core';
import { NonStandaloneDropdownComponent } from './non-standalone-dropdown.component';

@NgModule({
  declarations: [NonStandaloneDropdownComponent],
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class NonStandaloneDropdownModule {}
