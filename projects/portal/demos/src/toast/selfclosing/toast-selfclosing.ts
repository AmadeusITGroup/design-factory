import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfToast, type DfToastType } from '@design-factory/angular/toast';

interface ToastMessage {
  id: string;
  text: string;
  type: DfToastType;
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
  selector: 'df-demo-toast-selfclosing',
  templateUrl: './toast-selfclosing.html',
  imports: [DfButton, DfToast],
  styles: [
    `
      .toast-container {
        top: 112px;
        gap: var(--df-spacing-6);
        @media (max-width: 991px) {
          top: 84px;
        }
      }
    `
  ]
})
export class DfDemoToastSelfClosing {
  toastId = 0;

  readonly toastMsgs = signal<ToastMessage[]>([]);

  displayNewToast() {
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
