import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfDropdownToggle,
  DfDropdown,
  DfDropdownItemButton,
  DfDropdownItemLink
} from '@design-factory/angular/dropdown';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  template: `
    <div style="padding: var(--df-spacing-1)">
      <button id="btn-open" dfButton (click)="menu.open()" style="margin-right: var(--df-spacing-1)">Open</button>
      <button dfButton id="btn-close" (click)="menu.close()">Close</button>
    </div>
    <div id="container" style="padding: 170px; display: inline-block;">
      <div id="dropdown-container" style="padding: 20px;">
        <button [dfDropdownToggle]="menu" iconOnly aria-label="More options">
          <df-icon class="fa-light fa-ellipsis-v" />
        </button>
        <df-dropdown #menu [placement]="placement()">
          <a dfDropdownItem href="/" [active]="true">Link active</a>
          <button dfDropdownItem>Button not active with a long text</button>
          <df-separator />
          <a href="/" dfDropdownItem disabled>Disabled link</a>
          <button dfDropdownItem disabled>Disabled button</button>
        </df-dropdown>
      </div>
    </div>
  `,
  imports: [DfButton, DfIcon, DfDropdownToggle, DfDropdown, DfDropdownItemButton, DfDropdownItemLink, DfSeparator]
})
export class DropdownIcononly {
  readonly placement = input('bottom-start');
}
