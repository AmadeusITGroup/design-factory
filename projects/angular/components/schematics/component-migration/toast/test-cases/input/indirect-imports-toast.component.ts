import { Component } from '@angular/core';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';

const SHARED_IMPORTS = [NgbToastModule];

@Component({
  selector: 'app-indirect-imports-toast',
  template: `<ngb-toast class="df-toast-subtle toast-info">Indirect imports</ngb-toast>`,
  imports: SHARED_IMPORTS
})
export class IndirectImportsToastComponent {}
