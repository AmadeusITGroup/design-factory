import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-alert',
  templateUrl: './modal-alert.html',
  imports: [DfButton]
})
export class NgbdModalAlert {
  readonly type = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>, type: string) {
    this.type.set(type);
    this.modalService.open(content, { ariaLabelledBy: this.headingId });
  }
}
