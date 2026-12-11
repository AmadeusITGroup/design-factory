import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-withoutheader',
  templateUrl: './modal-withoutheader.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalWithoutheader {
  readonly closeResult = signal('');

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>) {
    this.modalService.open(content).result.then(
      (result) => {
        this.closeResult.set(`Closed with: ${result}`);
      },
      (reason) => {
        this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
      }
    );
  }

  primaryAction() {
    // implement your code here
  }

  secondaryAction() {
    // implement your code here
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }
}
