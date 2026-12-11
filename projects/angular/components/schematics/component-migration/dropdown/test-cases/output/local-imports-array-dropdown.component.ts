import { Component } from '@angular/core';
// TODO(df-migration dropdown.legacy-import): Legacy dropdown import remains for second-pass verification. Remove it after confirming no legacy dropdown APIs need it.
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

const DROPDOWN_IMPORTS = [NgbDropdownModule];

@Component({
  selector: 'app-local-imports-array-dropdown',
  template: `
    <!-- TODO(df-migration dropdown.review): This dropdown was migrated automatically. Verify behavior and visual appearance. -->
    <div>
      <button [dfDropdownToggle]="dropdownMenu">Local</button>
      <df-dropdown #dropdownMenu>
        <button dfDropdownItem>Local action</button>
      </df-dropdown>
    </div>
  `,
  // TODO(df-migration dropdown.indirect-component-imports): Component imports use an indirect value. Add the required DF dropdown imports after verifying its shape.
  imports: DROPDOWN_IMPORTS
})
export class LocalImportsArrayDropdownComponent {}
