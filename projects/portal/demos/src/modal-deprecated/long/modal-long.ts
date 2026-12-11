import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-long',
  templateUrl: './modal-long.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalLong {
  readonly closeResult = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>, scrollableInBody = false) {
    this.modalService.open(content, { ariaLabelledBy: this.headingId, scrollable: scrollableInBody }).result.then(
      (result) => {
        this.closeResult.set(`Closed with: ${result}`);
      },
      (reason) => {
        this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
      }
    );
  }

  saveChanges() {
    // implement your code here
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
