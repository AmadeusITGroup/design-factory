import { Component } from '@angular/core';
// TODO(df-migration toast.legacy-module-import): Legacy toast module import remains. Verify whether it is still needed for other legacy components or remove it after toast migration.
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';

const SHARED_IMPORTS = [NgbToastModule];

@Component({
  selector: 'app-indirect-imports-toast',
  template: `<df-toast type="info" autoHide>Indirect imports</df-toast>`,
  // TODO(df-migration toast.indirect-component-imports): Component imports use an indirect value. Add DfToast to that imports value after verifying its shape.
  imports: SHARED_IMPORTS
})
export class IndirectImportsToastComponent {}
