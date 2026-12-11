import { Component, signal } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-navbar-withdropdown',
  templateUrl: './navbar-withdropdown.html',
  imports: [NgbCollapse, NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class DfDemoDropdownInNavbar {
  readonly navbarCollapsed = signal(true);
  readonly navbarCollapsed2 = signal(true);

  toggleFirstCollapse() {
    this.navbarCollapsed.update((v) => !v);
  }
  toggleSecondCollapse() {
    this.navbarCollapsed2.update((v) => !v);
  }
}
