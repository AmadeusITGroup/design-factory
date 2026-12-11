import { Component } from '@angular/core';
// TODO(df-migration modal.legacy-import): Legacy modal scope remains for an unmigrated template or second-pass cleanup.
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';

const MODAL_IMPORTS = [NgbModalModule];

@Component({
  // TODO(df-migration modal.indirect-component-imports): Component imports use an indirect value. Add the required DF modal imports after verifying its shape.
  imports: MODAL_IMPORTS,
  template: `
    <!-- TODO(df-migration modal.review): This modal structure was migrated automatically. Verify behavior and visual appearance. -->
    <df-modal-header>
      Indirect imports
    </df-modal-header>
    <df-modal-body>Content</df-modal-body>
  `
})
export class IndirectImportsModalComponent {}
