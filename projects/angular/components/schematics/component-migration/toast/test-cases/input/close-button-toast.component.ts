import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'app-close-button-toast',
  template: `
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success" [autohide]="false">
      {{ successMessage }}
      <button
        type="button"
        aria-label="Close this toast message"
        class="df-btn-icononly fal fa-xmark ms-5 btn btn-outline-neutral df-btn-tertiary"
        (click)="closeSuccess()"
      ></button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-danger" [autohide]="false" (hidden)="closeError()">
      {{ errorMessage }}
      @if (isErrorClosable) {
        <button type="button" aria-label="Close" class="btn-close ms-2" (click)="closeError()"></button>
      }
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false">
      <span [innerHTML]="message"></span>
      <button
        type="button"
        aria-label="Close this toast message"
        i18n-aria-label="@@core.toast.close"
        class="btn btn-sm df-btn-tertiary df-btn-icononly fal fa-xmark ms-5"
        (click)="close()"
      ></button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-danger" [autohide]="false" (hidden)="onHidden()">
      {{ notification }}
      <button
        type="button"
        [attr.aria-label]="'notification.close' | translate"
        class="btn-close"
        (click)="removeMessage()"
      ></button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info">
      Not a close button
      <button type="button" class="btn btn-sm df-btn-tertiary" (click)="undo()">Undo</button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info">
      Item deleted
      <button type="button" class="btn btn-sm btn-outline-primary df-btn-tertiary df-toast-action" (click)="undo()">
        Undo
      </button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" (shown)="onShown()">
      Auto-hiding with a close handler
      <button type="button" aria-label="Close" class="btn-close ms-2 result-header-toast-close-btn" (click)="dismiss()"></button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info">
      Item moved
      <button type="button" class="btn btn-sm btn-outline-primary df-toast-action ms-2" [disabled]="busy">Undo</button>
      <a href="/history" class="df-toast-action">History</a>
      <button type="button" class="btn btn-sm df-btn-icononly fal fa-undo df-toast-action" aria-label="Undo"></button>
      <button type="button" class="df-toast-action" [class.active]="busy">Dynamic</button>
    </ngb-toast>
  `,
  imports: [DfInsertIconDirective, NgbToast]
})
export class CloseButtonToastComponent {
  successMessage = 'Saved';
  errorMessage = 'Failed';
  isErrorClosable = true;
  busy = false;
  message = 'Message';
  notification = 'Notification';

  closeSuccess() {}

  closeError() {}

  close() {}

  onHidden() {}

  removeMessage() {}

  undo() {}
}
