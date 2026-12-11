import { Component } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-unused-module-dropdown',
  template: `<button type="button">No dropdown here</button>`,
  imports: [NgbDropdownModule]
})
export class UnusedModuleDropdownComponent {}
