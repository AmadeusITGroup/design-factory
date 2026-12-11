import { Component } from '@angular/core';
// TODO(df-migration dropdown.legacy-import): Legacy dropdown import remains for second-pass verification. Remove it after confirming no legacy dropdown APIs need it.
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-unused-module-dropdown',
  template: `<button type="button">No dropdown here</button>`,
  imports: [NgbDropdownModule]
})
export class UnusedModuleDropdownComponent {}
