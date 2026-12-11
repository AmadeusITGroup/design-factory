import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { injectDfModalApi } from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-lazy-content',
  imports: [DfButton],
  template: `
    <p>Deferred modal content.</p>
    <button dfButton (click)="modal.close()">Close from deferred content</button>
  `
})
export class ModalLazyContent {
  protected readonly modal = injectDfModalApi();
}
