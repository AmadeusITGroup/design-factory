import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfInsertIconDirective, NgbToast],
  template: `
    <div class="p-3">
      <div class="row gy-2 gx-5">
        <div class="col-auto">
          @if (showClosableToastSolid()) {
            <ngb-toast dfInsertToastIcon class="toast-success" [autohide]="false">
              This is a solid closable toast
              <button
                type="button"
                aria-label="Close this toast message"
                class="btn btn-sm df-btn-outline-neutral-mirror df-btn-tertiary df-btn-icononly fal fa-xmark ms-5"
                (click)="showClosableToastSolid.set(false)"
              ></button>
            </ngb-toast>
          }
        </div>
        <div class="col-auto">
          @if (showClosableToastSubtle()) {
            <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success" [autohide]="false">
              This is a subtle closable toast
              <button
                type="button"
                aria-label="Close this toast message"
                class="btn btn-sm btn-outline-neutral df-btn-tertiary df-btn-icononly fal fa-xmark ms-5"
                (click)="showClosableToastSubtle.set(false)"
              ></button>
            </ngb-toast>
          }
        </div>
      </div>

      <button type="button" class="mt-3 btn btn-primary" (click)="reset()">Reset</button>
    </div>
  `
})
export class LegacyToastClosable {
  readonly showClosableToastSubtle = signal(true);
  readonly showClosableToastSolid = signal(true);

  reset() {
    this.showClosableToastSolid.set(true);
    this.showClosableToastSubtle.set(true);
  }
}
