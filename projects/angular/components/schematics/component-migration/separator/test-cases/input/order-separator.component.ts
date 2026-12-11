import { Component } from '@angular/core';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-order-separator',
  template: `
    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Actions</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">First</button>
        <hr class="dropdown-divider" />
        <button ngbDropdownItem class="dropdown-item">Second</button>
      </div>
    </div>
  `,
  styles: '.dropdown-divider { margin: 0; }',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem]
})
export class OrderSeparatorComponent {}
