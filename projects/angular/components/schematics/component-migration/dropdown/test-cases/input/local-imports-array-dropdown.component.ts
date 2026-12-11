import { Component } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

const DROPDOWN_IMPORTS = [NgbDropdownModule];

@Component({
  selector: 'app-local-imports-array-dropdown',
  template: `
    <div ngbDropdown>
      <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>Local</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem class="dropdown-item">Local action</button>
      </div>
    </div>
  `,
  imports: DROPDOWN_IMPORTS
})
export class LocalImportsArrayDropdownComponent {}
