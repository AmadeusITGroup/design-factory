import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';
import { DfButton } from '@design-factory/angular/button';

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'danger' | 'info' | 'warning';
}
const EXAMPLE_MESSAGES: Omit<ToastMessage, 'id'>[] = [
  {
    text: 'This is a success message',
    type: 'success'
  },
  {
    text: 'This is an error message',
    type: 'danger'
  },
  {
    text: 'This is an info message',
    type: 'info'
  },
  {
    text: 'This is a warning message',
    type: 'warning'
  }
] as const;

@Component({
  selector: 'df-demo-toast-deprecated-selfclosing',
  templateUrl: './toast-selfclosing.html',
  imports: [DfInsertIconDirective, NgbToast, DfButton],
  styles: [
    `
      .toast-container {
        top: 112px;
        @media (max-width: 991px) {
          top: 84px;
        }
      }
      @keyframes collapse-leave {
        from {
          margin-bottom: auto;
          max-height: 48px;
          min-height: 48px;
        }
        to {
          max-height: 0px;
          min-height: 0px;
          padding-top: 0;
          padding-bottom: 0;
          margin-bottom: 0;
        }
      }
      .collapse-leave {
        overflow: hidden;

        animation: collapse-leave 150ms ease-in-out;
      }
    `
  ]
})
export class DfDemoToastDeprecatedSelfClosing {
  toastId = 0;

  readonly toastMsgs = signal<ToastMessage[]>([]);

  displayNewSuccess() {
    if (this.toastMsgs().length >= 5) {
      return;
    }
    this.toastMsgs.update((msgs) => {
      const newMsg = {
        id: `${this.toastId++}`,
        ...EXAMPLE_MESSAGES[Math.floor(Math.random() * EXAMPLE_MESSAGES.length)]
      };
      return [...msgs, newMsg];
    });
  }

  removeToast(toastId: string) {
    this.toastMsgs.update((msgs) => msgs.filter((msg) => msg.id !== toastId));
  }
}
