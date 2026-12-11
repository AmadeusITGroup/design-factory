import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfDropdownToggle, DfDropdown, DfDropdownItemLink } from '@design-factory/angular/dropdown';

@Component({
  template: `
    <div id="dropdown-container" style="padding: 20px;">
      <button [dfDropdownToggle]="menu">Router dropdown</button>
      <df-dropdown #menu role="listbox">
        <a id="router-link" dfDropdownItem routerLink="/button/basic" aria-selected="false"> Router link </a>
        <a id="router-link-disabled" dfDropdownItem routerLink="/button/basic" disabled aria-selected="false">
          Disabled router link
        </a>
      </df-dropdown>
    </div>
  `,
  imports: [DfDropdownToggle, DfDropdown, DfDropdownItemLink, RouterLink]
})
export class DropdownRouterlink {}
