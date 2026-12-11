import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-dynamic-toast',
  template: `
    <ngb-toast dfInsertToastIcon [class]="'toast-' + toast.type" [autohide]="toast.autohide">{{ toast.message }}</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-{{ copyMessage?.type }}" [delay]="4000">
      <span class="text-nowrap">{{ copyMessage?.text }}</span>
    </ngb-toast>
    <ngb-toast
      dfInsertToastIcon
      class="df-toast-subtle my-3"
      [class.toast-success]="notification.type === 'success'"
      [class.toast-danger]="notification.type === 'danger'"
      [class.toast-warning]="notification.type === 'warning'"
      [autohide]="true"
    >
      {{ notification.message }}
    </ngb-toast>
    <ngb-toast
      dfInsertToastIcon
      class="df-toast-subtle"
      [ngClass]="{ 'toast-warning': isWarning, 'toast-success': isSuccess }"
      (hidden)="remove()"
    >
      ngClass type
    </ngb-toast>
    <ngb-toast class="mb-3" [class.df-toast-subtle]="toast.light" [class.toast-info]="isInfo">Mixed bindings</ngb-toast>
  `,
  imports: [NgClass, DfInsertIconDirective, NgbToast]
})
export class DynamicToastComponent {
  toast = { type: 'info', autohide: true, message: 'Message', light: true };
  copyMessage: { type: string; text: string } | null = null;
  notification = { type: 'success', message: 'Done' };
  isWarning = false;
  isSuccess = true;
  isInfo = true;

  remove() {}
}
