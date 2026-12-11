import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'df-demo-toast-deprecated-closable',
  templateUrl: './toast-closable.html',
  imports: [DfInsertIconDirective, NgbToast]
})
export class NgbdToastDeprecatedClosable {
  readonly showClosableToastSubtle = signal(true);
  readonly showClosableToastSolid = signal(true);

  reset() {
    this.showClosableToastSolid.set(true);
    this.showClosableToastSubtle.set(true);
  }
}
