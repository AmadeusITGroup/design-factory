import { DfSeparator } from '@design-factory/angular/separator';
import { Component } from '@angular/core';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-existing-separator-dropdown',
  template: `
    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Actions</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">First</button>
        <df-separator />
        <button ngbDropdownItem class="dropdown-item">Second</button>
      </div>
    </div>
  `,
  imports: [DfSeparator, NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem]
})
export class ExistingSeparatorDropdownComponent {}
