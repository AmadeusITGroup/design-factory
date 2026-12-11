import { DfToast, DfToastAction } from '@design-factory/angular/toast';
import { Component } from '@angular/core';

@Component({
  selector: 'app-close-button-toast',
  template: `
    <df-toast type="success" closable ariaCloseButtonLabel="Close this toast message" (closed)="closeSuccess()">
      {{ successMessage }}
    </df-toast>
    <df-toast (closed)="closeError()" type="danger" [closable]="isErrorClosable">
      {{ errorMessage }}
    </df-toast>
    <df-toast type="info" closable ariaCloseButtonLabel="Close this toast message" i18n-ariaCloseButtonLabel="@@core.toast.close" (closed)="close()">
      <span [innerHTML]="message"></span>
    </df-toast>
    <!-- TODO(df-migration toast.close-handler): The custom close button was replaced by closable. Its click handler "removeMessage()" differs from (closed); merge them. -->
    <df-toast (closed)="onHidden()" type="danger" closable [ariaCloseButtonLabel]="'notification.close' | translate">
      {{ notification }}
    </df-toast>
    <df-toast type="info" autoHide>
      Not a close button
      <button type="button" class="btn btn-sm df-btn-tertiary" (click)="undo()">Undo</button>
    </df-toast>
    <!-- TODO(df-migration toast.review): The toast has an action and auto-hides, so users may lose access to the action. DF guidelines recommend keeping such a toast open and closable. -->
    <df-toast type="info" autoHide>
      Item deleted
      <button type="button" dfToastAction (click)="undo()">
        Undo
      </button>
    </df-toast>
    <!-- TODO(df-migration toast.review): The removed close button click handler now runs on (closed), which also fires when the toast auto-hides. -->
    <!-- TODO(df-migration toast.close-button-class): [human] The removed close button had the class result-header-toast-close-btn. Remove stylesheet rules and tests that still reference it. -->
    <df-toast (shown)="onShown()" type="info" autoHide closable (closed)="dismiss()">
      Auto-hiding with a close handler
    </df-toast>
    <!-- TODO(df-migration toast.review): The toast has an action and auto-hides, so users may lose access to the action. DF guidelines recommend keeping such a toast open and closable. -->
    <!-- TODO(df-migration toast.action): A projected element uses the legacy df-toast-action class and was not converted. Use <button dfToastAction> for a text button. -->
    <df-toast type="info" autoHide>
      Item moved
      <button type="button" dfToastAction class="ms-2" [disabled]="busy">Undo</button>
      <a href="/history" class="df-toast-action">History</a>
      <button type="button" class="btn btn-sm df-btn-icononly fal fa-undo df-toast-action" aria-label="Undo"></button>
      <button type="button" dfToastAction [class.active]="busy">Dynamic</button>
    </df-toast>
  `,
  imports: [DfToast, DfToastAction]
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
