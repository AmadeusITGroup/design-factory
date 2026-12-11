import { Component } from '@angular/core';
import { NgbDropdown, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="solid" class="demo-cell" ngbDropdown #solidMenu="ngbDropdown">
          <button type="button" class="btn btn-primary" id="solidDropdownToggleId" ngbDropdownToggle>Solid</button>
          <div ngbDropdownMenu aria-labelledby="solidDropdownToggleId"></div>
        </div>
        <div id="outline" class="demo-cell" ngbDropdown #outlineMenu="ngbDropdown">
          <button type="button" class="btn btn-outline-primary" id="outlineDropdownToggleId" ngbDropdownToggle>
            Outline
          </button>
          <div ngbDropdownMenu aria-labelledby="outlineDropdownToggleId"></div>
        </div>
        <div id="outline-transparent" class="demo-cell" ngbDropdown #outlineTransparentMenu="ngbDropdown">
          <button
            type="button"
            class="btn btn-outline-primary df-btn-transparent"
            id="outlineTransparentDropdownToggleId"
            ngbDropdownToggle
          >
            Transparent
          </button>
          <div ngbDropdownMenu aria-labelledby="outlineTransparentDropdownToggleId"></div>
        </div>
      </div>

      <div class="demo-row">
        <div id="with-icon" class="demo-cell" ngbDropdown #withIconMenu="ngbDropdown">
          <button type="button" class="btn btn-outline-primary" id="withIconDropdownToggleId" ngbDropdownToggle>
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Icon
          </button>
          <div ngbDropdownMenu aria-labelledby="withIconDropdownToggleId"></div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownMenu, NgbDropdownToggle],
  styleUrls: ['../button/button.demo.scss']
})
export class DropdownLegacyToggle {}
