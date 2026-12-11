import { Component, ViewChild } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownAnchor,
  NgbDatepicker,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle
} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-skipped-dropdown',
  template: `
    <div
      ngbDropdown
      #api="ngbDropdown"
      [autoClose]="'outside'"
      container="body"
      dropdownClass="design-factory-v2"
      [placement]="placement"
      [popperOptions]="popperOptions"
      display="dynamic"
    >
      <button class="btn btn-link dropdown-toggle" ngbDropdownToggle>Link</button>
      <button class="btn btn-primary dropdown-toggle dropdown-toggle-split" ngbDropdownToggle>Split</button>
      <input ngbDropdownAnchor (focus)="api.open()" />
      <div ngbDropdownMenu class="dropdown-menu custom-menu">
        <button ngbDropdownItem class="dropdown-item">Skipped action</button>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-primary df-btn-icononly dropdown-toggle" ngbDropdownToggle>
        <span class="fa fa-ellipsis"></span>
      </button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Icon action</button>
      </div>
    </div>

    <div ngbDropdown #simpleApi="ngbDropdown">
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Programmatic</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item" (click)="simpleApi.close()">Close</button>
      </div>
    </div>

    <div ngbDropdown container="body">
      <button class="btn btn-link dropdown-toggle" ngbDropdownToggle>Filters</button>
      <div ngbDropdownMenu class="dropdown-menu custom-filter-menu">
        <form>
          <label>
            <input type="checkbox" />
            Only selected
          </label>
        </form>
        <div ngbDropdownItem class="dropdown-item" disabled>Unsupported host</div>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Unsupported host</button>
      <div ngbDropdownMenu>
        <div ngbDropdownItem class="dropdown-item" disabled>Unsupported host</div>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Select dates</button>
      <div ngbDropdownMenu class="dropdown-menu datepicker-menu">
        <ngb-datepicker #datePicker="ngbDatepicker"></ngb-datepicker>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-link dropdown-toggle" ngbDropdownToggle>Link style</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Link action</button>
      </div>
    </div>

    <div ngbDropdown autoClose="outside" container="body">
      <button class="btn btn-outline-neutral" ngbDropdownToggle>Shell</button>
      <div ngbDropdownMenu class="d-none"></div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-primary df-btn-icononly dropdown-toggle" ngbDropdownToggle>
        <span class="fa fa-cog" aria-hidden="true"></span>
        <span class="visually-hidden">Settings</span>
      </button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Settings action</button>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownAnchor, NgbDatepicker]
})
export class SkippedDropdownComponent {
  @ViewChild(NgbDropdown) dropdown!: NgbDropdown;

  placement = 'bottom-left';
  popperOptions(options: unknown) {
    return options;
  }
}
