import { Component, input } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownButtonItem,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  template: `
    <div id="container" style="padding: 0 100px 140px 0; display: inline-block;">
      <div ngbDropdown #menu="ngbDropdown">
        <button
          type="button"
          class="btn btn-primary"
          [class.btn-sm]="size() === 'sm'"
          [class.btn-lg]="size() === 'lg'"
          id="dropdownToggleId"
          ngbDropdownToggle
        >
          Sized
        </button>
        <div
          ngbDropdownMenu
          aria-labelledby="dropdownToggleId"
          [class.df-dropdown-menu-sm]="size() === 'sm'"
          [class.df-dropdown-menu-lg]="size() === 'lg'"
        >
          <button type="button" ngbDropdownItem class="dropdown-item">First item</button>
          <button type="button" ngbDropdownItem class="dropdown-item">Second item</button>
        </div>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownButtonItem, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle]
})
export class DropdownLegacySizes {
  readonly size = input<'sm' | 'md' | 'lg'>('md');
}
