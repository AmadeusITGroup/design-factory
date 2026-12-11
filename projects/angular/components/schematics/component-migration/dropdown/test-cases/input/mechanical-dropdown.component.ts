import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownButtonItem,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle
} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mechanical-dropdown',
  styles: '.dropdown-toggle::after { color: red; }',
  styleUrl: './mechanical-dropdown.component.scss',
  template: `
    <div ngbDropdown class="d-inline-block">
      <button type="button" class="btn btn-primary dropdown-toggle" id="basicDropdown" ngbDropdownToggle>Actions</button>
      <div ngbDropdownMenu aria-labelledby="basicDropdown">
        <button type="button" ngbDropdownItem class="dropdown-item active" (click)="select('one')">One</button>
        <a ngbDropdownItem class="dropdown-item" href="/two" [class.active]="twoActive">Two</a>
        <hr class="dropdown-divider" />
        <button type="button" ngbDropdownItem class="dropdown-item" disabled>Disabled</button>
      </div>
    </div>

    <div ngbDropdown placement="bottom-right auto" [open]="opened" (openChange)="opened = $event" class="d-inline-block">
      <button class="btn btn-outline-neutral btn-sm dropdown-toggle" ngbDropdownToggle aria-label="More">More</button>
      <div ngbDropdownMenu class="dropdown-menu dropdown-menu-lg dropdown-menu-right">
        <a ngbDropdownItem class="dropdown-item" href="/first">First</a>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-outline-primary dropdown-toggle" [class.btn-lg]="large" [class.p-0]="compact" ngbDropdownToggle>Dynamic size</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Dynamic action</button>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" [ngClass]="toggleClasses" ngbDropdownToggle>Dynamic classes</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Generic action</button>
      </div>
    </div>

    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" [class.p-0]="compact" ngbDropdownToggle>Unrelated dynamic class</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Unrelated action</button>
      </div>
    </div>

    <div ngbDropdown>
      <button dfButton appearance="outline" ngbDropdownToggle>Manual button</button>
      <div ngbDropdownMenu>
        @for (option of options; track option) {
          <button ngbDropdownItem class="dropdown-item" (click)="select(option)">{{ option }}</button>
        }
      </div>
    </div>

    <span ngbDropdown class="d-inline-block" qa-id="version-selector">
      <button class="btn btn-neutral dropdown-toggle" ngbDropdownToggle>Versions</button>
      <div ngbDropdownMenu>
        <a ngbDropdownItem class="dropdown-item" href="/versions/latest">Latest</a>
      </div>
    </span>

    <div ngbDropdown container="body">
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Escaped</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Escaped action</button>
      </div>
    </div>

    <div ngbDropdown container="body" display="dynamic" [popperOptions]="popperOptions">
      <button class="btn btn-outline-primary dropdown-toggle" ngbDropdownToggle>Positioned</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Positioned action</button>
      </div>
    </div>

    <div ngbDropdown class="btn-group" role="group">
      <button class="btn btn-outline-primary dropdown-toggle" ngbDropdownToggle>Grouped dropdown</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Grouped action</button>
      </div>
    </div>
  `,
  imports: [DfButton, NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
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
