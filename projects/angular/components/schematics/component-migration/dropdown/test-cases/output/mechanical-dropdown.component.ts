import { DfDropdown, DfDropdownItemButton, DfDropdownItemLink, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-dropdown',
  styles: '/* TODO(df-migration dropdown.style): [human] Legacy dropdown selector uses .dropdown-toggle. Review the style mapping in .df-migration/dropdown/guide.md. */ .dropdown-toggle::after { color: red; }',
  styleUrl: './mechanical-dropdown.component.scss',
  template: `
    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div class="d-inline-block">
      <button type="button" id="basicDropdown" [dfDropdownToggle]="dropdownMenu">Actions</button>
      <df-dropdown #dropdownMenu>
        <button type="button" dfDropdownItem (click)="select('one')" active>One</button>
        <a dfDropdownItem href="/two" [active]="twoActive">Two</a>
        <hr class="dropdown-divider" />
        <button type="button" dfDropdownItem disabled>Disabled</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div class="d-inline-block">
      <button aria-label="More" [dfDropdownToggle]="dropdownMenu1" variant="neutral" appearance="outline" size="sm">More</button>
      <df-dropdown #dropdownMenu1 [opened]="opened" (openedChange)="opened = $event" placement="bottom-end auto" size="lg">
        <a dfDropdownItem href="/first">First</a>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <!-- TODO(df-migration dropdown.dynamic-toggle-class): Dynamic dropdown toggle classes were not migrated. Check whether they still target legacy button classes. -->
      <button [class.btn-lg]="large" [class.p-0]="compact" [dfDropdownToggle]="dropdownMenu2" appearance="outline">Dynamic size</button>
      <df-dropdown #dropdownMenu2>
        <button dfDropdownItem>Dynamic action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <!-- TODO(df-migration dropdown.dynamic-toggle-class): Dynamic dropdown toggle classes were not migrated. Check whether they still target legacy button classes. -->
      <button [ngClass]="toggleClasses" [dfDropdownToggle]="dropdownMenu3">Dynamic classes</button>
      <df-dropdown #dropdownMenu3>
        <button dfDropdownItem>Generic action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button [class.p-0]="compact" [dfDropdownToggle]="dropdownMenu4">Unrelated dynamic class</button>
      <df-dropdown #dropdownMenu4>
        <button dfDropdownItem>Unrelated action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button appearance="outline" [dfDropdownToggle]="dropdownMenu5">Manual button</button>
      <df-dropdown #dropdownMenu5>
        @for (option of options; track option) {
          <button dfDropdownItem (click)="select(option)">{{ option }}</button>
        }
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <span class="d-inline-block" qa-id="version-selector">
      <button [dfDropdownToggle]="dropdownMenu6" variant="neutral">Versions</button>
      <df-dropdown #dropdownMenu6>
        <a dfDropdownItem href="/versions/latest">Latest</a>
      </df-dropdown>
    </span>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu7">Escaped</button>
      <df-dropdown #dropdownMenu7 container="body">
        <button dfDropdownItem>Escaped action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration dropdown.custom-positioning): [human] Legacy dropdown positioning configuration was not fully migrated. Verify placement and overlay behavior. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu8" appearance="outline">Positioned</button>
      <df-dropdown #dropdownMenu8 container="body">
        <button dfDropdownItem>Positioned action</button>
      </df-dropdown>
    </div>

    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div class="btn-group" role="group">
      <button [dfDropdownToggle]="dropdownMenu9" appearance="outline">Grouped dropdown</button>
      <df-dropdown #dropdownMenu9>
        <button dfDropdownItem>Grouped action</button>
      </df-dropdown>
    </div>
  `,
  imports: [DfButton, DfDropdown, DfDropdownItemButton, DfDropdownItemLink, DfDropdownToggle]
})
export class MechanicalDropdownComponent {
  opened = false;
  large = false;
  compact = false;
  twoActive = true;
  toggleClasses = {};
  options = ['Manual action'];
  popperOptions = {};

  select(value: string) {
    return value;
  }
}
