import { Component, input } from '@angular/core';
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
      <button id="btn-open" (click)="menu.open()" style="margin-right: var(--df-spacing-1)">Open</button>
      <button id="btn-close" (click)="menu.close()">Close</button>
    </div>
    <div id="container" style="padding: 170px; display: inline-block;">
      <div id="dropdown-container" style="padding: 20px;">
        <button [dfDropdownToggle]="menu">Basic dropdown</button>
        <df-dropdown #menu [placement]="placement()" [container]="container()" role="listbox">
          <a dfDropdownItem href="/" [active]="true" aria-selected="true">Link active</a>
          <button dfDropdownItem aria-selected="false">Button not active with a long text</button>
          <df-separator />
          <a href="/" dfDropdownItem disabled aria-selected="false">Disabled link</a>
          <button dfDropdownItem disabled aria-selected="false">Disabled button</button>
        </df-dropdown>
      </div>
    </div>
    <div style="padding: var(--df-spacing-1)">
      <button id="btn-after">After</button>
    </div>
  `,
  imports: [DfDropdownToggle, DfDropdown, DfDropdownItemButton, DfDropdownItemLink, DfSeparator]
})
export class DropdownBasic {
  readonly placement = input('bottom-start');
  readonly container = input<'body' | null>(null);
}
