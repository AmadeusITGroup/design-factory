import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfInsertIconDirective, NgbToast],
  template: `
    <div class="p-3">
      <h3>Solid</h3>
      <div class="row gy-2 gx-5">
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="toast-success" [autohide]="false"> This is a success toast </ngb-toast>
        </div>
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="toast-danger" [autohide]="false"> This is an error toast </ngb-toast>
        </div>
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="toast-info" [autohide]="false"> This is an info toast </ngb-toast>
        </div>
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="toast-warning" [autohide]="false"> This is a warning toast </ngb-toast>
        </div>
      </div>

      <h3 class="mt-4">Subtle</h3>
      <div class="row gy-2 gx-5">
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success" [autohide]="false">
            This is a success toast
          </ngb-toast>
        </div>
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-danger" [autohide]="false">
            This is an error toast
          </ngb-toast>
        </div>
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false">
            This is an info toast
          </ngb-toast>
        </div>
        <div class="col-auto">
          <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-warning" [autohide]="false">
            This is a warning toast
          </ngb-toast>
        </div>
      </div>
    </div>
  `
})
export class LegacyToastBasic {}
