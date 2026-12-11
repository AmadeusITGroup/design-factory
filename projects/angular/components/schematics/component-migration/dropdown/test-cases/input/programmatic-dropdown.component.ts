import { Component, ViewChild, ViewChildren, QueryList, viewChild } from '@angular/core';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmatic-dropdown',
  template: `
    <div ngbDropdown #dropdown="ngbDropdown">
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Programmatic</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item" (click)="dropdown.close()">Close</button>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem]
})
export class ProgrammaticDropdownComponent {
  @ViewChild(NgbDropdown) dropdownByType?: NgbDropdown;
  @ViewChild('dropdown') dropdownByRef?: NgbDropdown;
  @ViewChildren(NgbDropdown) dropdowns?: QueryList<NgbDropdown>;
  readonly dropdownSignal = viewChild<NgbDropdown>('dropdown');

  closeDropdown(dropdown: NgbDropdown) {
    dropdown.close();
  }
}
