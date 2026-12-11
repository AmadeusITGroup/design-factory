import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfToast, DfToastAction } from '@design-factory/angular/toast';

@Component({
  selector: 'app-toast-action',
  imports: [DfButton, DfIcon, DfToast, DfToastAction],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-5);
    }

    .toasts {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: var(--df-spacing-5);
    }

    p {
      margin: 0;
    }
  `,
  template: `
    <div class="toasts">
      <df-toast type="info">
        This is a toast with an action
        <button dfToastAction (click)="undo()"><df-icon class="fa-light fa-undo" />Undo</button>
      </df-toast>
      <df-toast type="info" closable [(visible)]="showClosableToast">
        This is a toast with an action
        <button dfToastAction (click)="undo()"><df-icon class="fa-light fa-undo" />Undo</button>
      </df-toast>
    </div>

    @if (undone()) {
      <p test-id="undo-status">Undo completed</p>
    }
    <button dfButton (click)="reset()">Reset</button>
  `
})
export class ToastAction {
  readonly showClosableToast = signal(true);
  readonly undone = signal(false);

  undo() {
    this.undone.set(true);
  }

  reset() {
    this.showClosableToast.set(true);
    this.undone.set(false);
  }
}
