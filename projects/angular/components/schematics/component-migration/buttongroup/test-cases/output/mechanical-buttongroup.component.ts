import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-buttongroup',
  styles: '/* TODO(df-migration buttongroup.style): [human] Legacy buttongroup selector uses .btn-group. Review the style mapping in .df-migration/buttongroup/guide.md. */ .btn-group > .btn { gap: 0.25rem; }',
  styleUrl: './mechanical-buttongroup.component.scss',
  template: `
    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group [attr.role]="groupRole" aria-label="Default actions">
      <button dfButton>One</button>
      <a dfButton href="/two">Two</a>
    </df-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group role="toolbar" aria-label="Mixed appearance actions" appearance="solid">
      <button dfButton>Main</button>
      <button dfButton appearance="outline">Secondary</button>
    </df-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Solid actions" size="sm" appearance="solid">
      <button dfButton>Save</button>
      <button dfButton>Close</button>
    </df-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group class="mt-2" aria-label="Icon actions" orientation="vertical" size="lg">
      <button dfIconButton aria-label="Edit"></button>
      <button dfIconButton aria-label="Delete"></button>
    </df-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Nested dropdown actions" size="sm">
      <button dfButton>Filter</button>
        <button [dfDropdownToggle]="filterMenu">More</button>
    </df-button-group>
<df-dropdown #filterMenu>
      <button dfDropdownItem>Archived</button>
    </df-dropdown>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Direct dropdown actions">
      <button [dfDropdownToggle]="directMenu">Direct</button>
    </df-button-group>
<df-dropdown #directMenu>
      <button dfDropdownItem>Direct action</button>
    </df-dropdown>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Conditional actions">
      <ng-container>
        <button dfButton>Always</button>
        @if (extra) {
          <button dfButton>Extra</button>
        }
      </ng-container>
    </df-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Repeated actions" size="sm">
      @for (action of actions; track action.id) {
        <button dfIconButton [class]="action.icon" [attr.aria-label]="action.label"></button>
      }
    </df-button-group>
  `,
  imports: [DfButton, DfIconButton, DfDropdown, DfDropdownItemButton, DfDropdownToggle, DfButtonGroup]
})
export class MechanicalButtongroupComponent {
  extra = true;
  groupRole = 'group';
  actions = [
    { id: 'edit', icon: 'fa-pen', label: 'Edit' },
    { id: 'delete', icon: 'fa-trash', label: 'Delete' }
  ];
}
