import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-information',
  templateUrl: './modal-information.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalInformation {
  readonly closeResult = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: this.headingId }).result.then(
      () => {},
      (reason) => {
        this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
      }
    );
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'with: pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'with: clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }
}
