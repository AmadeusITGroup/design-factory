import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
// TODO(df-migration dropdown.programmatic-api): [human] NgbDropdown is still referenced in TypeScript. Replace ViewChild, ViewChildren, open, close, toggle, and isOpen usage with the new API manually.
import { Component, ViewChild } from '@angular/core';
// TODO(df-migration dropdown.legacy-import): Legacy dropdown import remains for second-pass verification. Remove it after confirming no legacy dropdown APIs need it.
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
    <!-- TODO(df-migration dropdown.structure): [human] Dropdown was left in legacy markup because it is not a supported one-toggle/one-menu pattern. Check adjacent dropdown TODOs for the unsupported feature. -->
    <!-- TODO(df-migration dropdown.auto-close): [human] Legacy autoClose behavior was not migrated. Verify the old dismissal behavior manually. -->
    <!-- TODO(df-migration dropdown.anchor): [human] ngbDropdownAnchor is not supported by the new dropdown API. Rebuild the anchor/toggle relationship manually with a supported toggle or another overlay component. -->
    <!-- TODO(df-migration dropdown.split): [human] Split dropdown button structure was not migrated. Rebuild the split button manually. -->
    <!-- TODO(df-migration dropdown.custom-positioning): [human] Legacy dropdown positioning configuration was not fully migrated. Verify placement and overlay behavior. -->
    <!-- TODO(df-migration dropdown.custom-menu-classes): [human] Dropdown menu has custom classes. Verify whether the styling still applies to the new overlay. -->
    <!-- TODO(df-migration dropdown.programmatic-api): [human] Programmatic NgbDropdown API usage was not migrated. Replace open, close, toggle, isOpen, ViewChild, ViewChildren, and template-reference usage with the new API manually. -->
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

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <!-- TODO(df-migration dropdown.icon-only-accessible-name): [human] Icon-only dropdown toggle needs an accessible name. -->
      <button [dfDropdownToggle]="dropdownMenu" iconOnly>
        <span class="fa fa-ellipsis"></span>
      </button>
      <df-dropdown #dropdownMenu>
        <button dfDropdownItem>Icon action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration dropdown.programmatic-api): [human] Programmatic NgbDropdown API usage was not migrated. Replace open, close, toggle, isOpen, ViewChild, ViewChildren, and template-reference usage with the new API manually. -->
    <div>
      <button [dfDropdownToggle]="simpleApi">Programmatic</button>
      <df-dropdown #simpleApi>
        <button dfDropdownItem (click)="simpleApi.close()">Close</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration dropdown.rich-menu): [human] Dropdown menu contains non-item content. This is not supported by the new dropdown API and will not be supported in future versions. Rebuild it with supported dropdown items or another overlay component. -->
    <!-- TODO(df-migration dropdown.custom-menu-classes): [human] Dropdown menu has custom classes. Verify whether the styling still applies to the new overlay. -->
    <div>
      <!-- TODO(df-migration dropdown.btn-link-toggle): [human] btn-link dropdown toggle styling has no direct deterministic visual migration. Verify manually. -->
      <button class="btn btn-link" [dfDropdownToggle]="dropdownMenu1">Filters</button>
      <df-dropdown class="custom-filter-menu" #dropdownMenu1 container="body">
        <form>
          <label>
            <input type="checkbox" />
            Only selected
          </label>
        </form>
        <!-- TODO(df-migration dropdown.unsupported-item-host): [human] ngbDropdownItem is used on an unsupported host. Convert it to a button or link manually. -->
        <div ngbDropdownItem class="dropdown-item" disabled>Unsupported host</div>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu2">Unsupported host</button>
      <df-dropdown #dropdownMenu2>
        <!-- TODO(df-migration dropdown.unsupported-item-host): [human] ngbDropdownItem is used on an unsupported host. Convert it to a button or link manually. -->
        <div ngbDropdownItem class="dropdown-item" disabled>Unsupported host</div>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.structure): [human] Dropdown was left in legacy markup because it is not a supported one-toggle/one-menu pattern. Check adjacent dropdown TODOs for the unsupported feature. -->
    <!-- TODO(df-migration dropdown.datepicker): [human] Dropdown menu contains an ng-bootstrap datepicker. Datepicker-in-dropdown content is not supported by the new dropdown API. Rebuild it with a datepicker component or another dedicated overlay. -->
    <!-- TODO(df-migration dropdown.rich-menu): [human] Dropdown menu contains non-item content. This is not supported by the new dropdown API and will not be supported in future versions. Rebuild it with supported dropdown items or another overlay component. -->
    <!-- TODO(df-migration dropdown.custom-menu-classes): [human] Dropdown menu has custom classes. Verify whether the styling still applies to the new overlay. -->
    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Select dates</button>
      <div ngbDropdownMenu class="dropdown-menu datepicker-menu">
        <ngb-datepicker #datePicker="ngbDatepicker"></ngb-datepicker>
      </div>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <!-- TODO(df-migration dropdown.btn-link-toggle): [human] btn-link dropdown toggle styling has no direct deterministic visual migration. Verify manually. -->
      <button class="btn btn-link" [dfDropdownToggle]="dropdownMenu3">Link style</button>
      <df-dropdown #dropdownMenu3>
        <button dfDropdownItem>Link action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration dropdown.auto-close): [human] Legacy autoClose behavior was not migrated. Verify the old dismissal behavior manually. -->
    <!-- TODO(df-migration dropdown.custom-menu-classes): [human] Dropdown menu has custom classes. Verify whether the styling still applies to the new overlay. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu4" variant="neutral" appearance="outline">Shell</button>
      <df-dropdown class="d-none" #dropdownMenu4 container="body"></df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu5" iconOnly>
        <span class="fa fa-cog" aria-hidden="true"></span>
        <span class="visually-hidden">Settings</span>
      </button>
      <df-dropdown #dropdownMenu5>
        <button dfDropdownItem>Settings action</button>
      </df-dropdown>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownAnchor, NgbDatepicker, DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class SkippedDropdownComponent {
  @ViewChild(NgbDropdown) dropdown!: NgbDropdown;

  placement = 'bottom-left';
  popperOptions(options: unknown) {
    return options;
  }
}
