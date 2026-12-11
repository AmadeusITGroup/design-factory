import { Component } from '@angular/core';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';

const MODAL_IMPORTS = [NgbModalModule];

@Component({
  imports: MODAL_IMPORTS,
  template: `
    <div class="modal-header">
      <h2 class="modal-title">Indirect imports</h2>
      <button class="btn-close" type="button" (click)="dismiss()"></button>
    </div>
    <div class="modal-body">Content</div>
  `
})
export class IndirectImportsModalComponent {}
