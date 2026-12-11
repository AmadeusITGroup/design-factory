import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'df-demo-toast-deprecated-action',
  templateUrl: './toast-action.html',
  imports: [DfInsertIconDirective, NgbToast]
})
export class NgbdToastDeprecatedAction {
  readonly showClosableToast = signal(true);

  actionDemo() {
    window.alert('Undo');
  }

  reset() {
    this.showClosableToast.set(true);
  }
}
