import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-buttongroup',
  styles: '.btn-group > .btn { gap: 0.25rem; }',
  styleUrl: './mechanical-buttongroup.component.scss',
  template: `
    <div class="btn-group" [attr.role]="groupRole" aria-label="Default actions">
      <button dfButton appearance="outline">One</button>
      <a dfButton appearance="outline" href="/two">Two</a>
    </div>

    <div class="btn-group" role="toolbar" aria-label="Mixed appearance actions">
      <button dfButton>Main</button>
      <button dfButton appearance="outline">Secondary</button>
    </div>

    <div class="btn-group btn-group-sm" aria-label="Solid actions">
      <button dfButton size="sm">Save</button>
      <button dfButton size="sm">Close</button>
    </div>

    <div class="btn-group-vertical btn-group-lg mt-2" aria-label="Icon actions">
      <button dfIconButton appearance="outline" aria-label="Edit"></button>
      <button dfIconButton appearance="outline" aria-label="Delete"></button>
    </div>

    <div class="btn-group btn-group-sm" aria-label="Nested dropdown actions">
      <button dfButton appearance="outline" size="sm">Filter</button>
      <div class="btn-group btn-group-sm">
        <button [dfDropdownToggle]="filterMenu" appearance="outline">More</button>
        <df-dropdown #filterMenu>
          <button dfDropdownItem>Archived</button>
        </df-dropdown>
      </div>
    </div>

    <div class="btn-group" aria-label="Direct dropdown actions">
      <button [dfDropdownToggle]="directMenu" appearance="outline">Direct</button>
      <df-dropdown #directMenu>
        <button dfDropdownItem>Direct action</button>
      </df-dropdown>
    </div>

    <div class="btn-group" role="group" aria-label="Conditional actions">
      <ng-container>
        <button dfButton appearance="outline">Always</button>
        @if (extra) {
          <button dfButton appearance="outline">Extra</button>
        }
      </ng-container>
    </div>

    <div class="btn-group btn-group-sm" role="group" aria-label="Repeated actions">
      @for (action of actions; track action.id) {
        <button dfIconButton appearance="outline" size="sm" [class]="action.icon" [attr.aria-label]="action.label"></button>
      }
    </div>
  `,
  imports: [DfButton, DfIconButton, DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class MechanicalButtongroupComponent {
  extra = true;
  groupRole = 'group';
  actions = [
    { id: 'edit', icon: 'fa-pen', label: 'Edit' },
    { id: 'delete', icon: 'fa-trash', label: 'Delete' }
  ];
}
