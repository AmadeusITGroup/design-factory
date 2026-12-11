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
    <div class="p-1">
      <button type="button" id="btn-open" class="btn btn-primary me-1" (click)="menu.open()">Open</button>
      <button type="button" id="btn-close" class="btn btn-primary" (click)="menu.close()">Close</button>
    </div>
    <div id="container" style="padding-block: 0 170px; padding-inline: 0 120px; display: inline-block;">
      <div id="dropdown-container" style="padding: 20px;">
        <div class="btn-group">
          <button
            type="button"
            class="btn"
            [class.btn-primary]="appearance() === 'solid'"
            [class.btn-outline-primary]="appearance() === 'outline'"
          >
            Split
          </button>
          <div
            class="btn-group"
            ngbDropdown
            #menu="ngbDropdown"
            [placement]="position()"
            role="group"
            aria-label="Button group with nested dropdown"
          >
            <button
              type="button"
              class="btn dropdown-toggle-split"
              [class.btn-primary]="appearance() === 'solid'"
              [class.btn-outline-primary]="appearance() === 'outline'"
              id="dropdownToggleId"
              ngbDropdownToggle
            >
              <span class="visually-hidden">Toggle Dropdown</span>
            </button>
            <div class="dropdown-menu" ngbDropdownMenu>
              <a ngbDropdownItem class="dropdown-item active" href="#">Link active</a>
              <button type="button" ngbDropdownItem class="dropdown-item">Button not active</button>
              <hr class="dropdown-divider" />
              <a ngbDropdownItem href="javascript:void(0);" class="disabled" aria-disabled="true" tabindex="-1"
                >Disabled link</a
              >
              <button type="button" ngbDropdownItem class="dropdown-item" disabled>Disabled button</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class DropdownLegacySplit {
  readonly position = input('bottom-start', {
    transform: (value: string | null | undefined) => value ?? 'bottom-start'
  });
  readonly appearance = input('solid', {
    transform: (value: 'solid' | 'outline' | null | undefined) => value ?? 'solid'
  });
}
