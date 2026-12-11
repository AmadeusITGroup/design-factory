import { Component } from '@angular/core';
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
    <div id="container" style="padding: 170px; display: inline-block;">
      <div id="dropdown-container" style="padding: 20px;">
        <div ngbDropdown #menu="ngbDropdown">
          <button
            type="button"
            class="btn btn-primary df-btn-icononly fa-light fa-ellipsis-v df-standalone-dropdown-toggle"
            id="dropdownToggleId"
            ngbDropdownToggle
            aria-label="More options"
          ></button>
          <div ngbDropdownMenu aria-labelledby="dropdownToggleId">
            <a ngbDropdownItem class="dropdown-item active" href="#">Link active</a>
            <button type="button" ngbDropdownItem class="dropdown-item">Button not active with a long text</button>
            <hr class="dropdown-divider" />
            <a ngbDropdownItem href="javascript:void(0);" class="disabled" aria-disabled="true" tabindex="-1"
              >Disabled link</a
            >
            <button type="button" ngbDropdownItem class="dropdown-item" disabled>Disabled button</button>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class DropdownLegacyIconOnly {}
