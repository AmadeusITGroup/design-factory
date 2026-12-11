import { NgModule } from '@angular/core';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';
import { NonStandaloneDropdownComponent } from './non-standalone-dropdown.component';

@NgModule({
  declarations: [NonStandaloneDropdownComponent],
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem]
})
export class NonStandaloneDropdownModule {}
