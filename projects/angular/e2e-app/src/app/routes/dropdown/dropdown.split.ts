import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import {
  DfDropdown,
  DfDropdownItemButton,
  DfDropdownItemLink,
  DfDropdownToggle
} from '@design-factory/angular/dropdown';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  template: `
    <div style="padding: var(--df-spacing-1)">
      <button id="btn-open" dfButton (click)="menu.open()" style="margin-inline-end: var(--df-spacing-1)">Open</button>
      <button dfButton id="btn-close" (click)="menu.close()">Close</button>
    </div>
    <div id="container" style="padding-block: 0 170px; padding-inline: 0 120px; display: inline-block;">
      <div id="dropdown-container" style="padding: 20px;">
        <df-button-group aria-label="Split button" [appearance]="appearance()">
          <button dfButton>Split</button>
          <button [dfDropdownToggle]="menu" aria-label="Toggle Dropdown"></button>
          <df-dropdown #menu [placement]="placement()">
            <a dfDropdownItem href="#" [active]="true">Link active</a>
            <button dfDropdownItem>Button not active</button>
            <df-separator />
            <a href="javascript:void(0);" dfDropdownItem disabled>Disabled link</a>
            <button dfDropdownItem disabled>Disabled button</button>
          </df-dropdown>
        </df-button-group>
      </div>
    </div>
  `,
  imports: [
    DfButton,
    DfButtonGroup,
    DfDropdownToggle,
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownItemLink,
    DfSeparator
  ]
})
export class DropdownSplit {
  readonly placement = input('bottom-start', {
    transform: (value: string | null | undefined) => value ?? 'bottom-start'
  });
  readonly appearance = input('solid', {
    transform: (value: 'solid' | 'outline' | null | undefined) => value ?? 'solid'
  });
}
