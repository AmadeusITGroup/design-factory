import { Component } from '@angular/core';
import { DfDropdown, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="solid" class="demo-cell">
          <df-dropdown #solidMenu />
          <button [dfDropdownToggle]="solidMenu" appearance="solid">Solid</button>
        </div>
        <div id="outline" class="demo-cell">
          <df-dropdown #outlineMenu />
          <button [dfDropdownToggle]="outlineMenu" appearance="outline">Outline</button>
        </div>
        <div id="outline-transparent" class="demo-cell">
          <df-dropdown #outlineTransparentMenu />
          <button [dfDropdownToggle]="outlineTransparentMenu" appearance="outline" transparent>Transparent</button>
        </div>
      </div>

      <div class="demo-row">
        <div id="with-icon" class="demo-cell">
          <df-dropdown #withIconMenu />
          <button [dfDropdownToggle]="withIconMenu" appearance="outline">
            <df-icon class="icon-df-bluetooth" />
            Icon
          </button>
        </div>
      </div>
    </div>
  `,
  imports: [DfDropdown, DfDropdownToggle, DfIcon],
  styleUrls: ['../button/button.demo.scss']
})
export class DropdownToggle {}
