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
          <ngb-toast dfInsertToastIcon class="toast-info" [autohide]="false">
            This is a toast with action
            <button type="button" class="btn df-btn-outline-neutral-mirror df-btn-tertiary btn-sm ms-4 df-toast-action">
              <span class="fa-light fa-undo"></span>Undo
            </button>
          </ngb-toast>
        </div>
        <div class="col-auto">
          @if (showClosableToast()) {
            <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false">
              This is a toast with action
              <button type="button" class="btn btn-outline-primary df-btn-tertiary btn-sm ms-4 df-toast-action">
                <span class="fa-light fa-undo"></span>Undo
              </button>
              <button
                type="button"
                aria-label="Close this toast message"
                class="btn btn-sm btn-outline-neutral df-btn-tertiary df-btn-icononly fal fa-xmark ms-2"
                (click)="showClosableToast.set(false)"
              ></button>
            </ngb-toast>
          }
        </div>
      </div>

      <button type="button" class="mt-3 btn btn-primary" (click)="reset()">Reset</button>
    </div>
  `
})
export class LegacyToastAction {
  readonly showClosableToast = signal(true);

  reset() {
    this.showClosableToast.set(true);
  }
}
