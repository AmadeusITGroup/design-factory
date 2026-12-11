import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfToast } from '@design-factory/angular/toast';

@Component({
  selector: 'app-toast-closable',
  imports: [DfButton, DfToast],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-5);
    }
  `,
  template: `
    <df-toast #toast type="success" closable>This is a closable toast</df-toast>

    <button dfButton (click)="toast.open()">Reset</button>
  `
})
export class ToastClosable {}
