import { DfToast } from '@design-factory/angular/toast';
import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-toast',
  template: `
    <!-- TODO(df-migration toast.dynamic-type): Legacy toast type classes became a [type] binding. Verify it only produces success, info, warning, or danger. -->
    <!-- TODO(df-migration toast.appearance): [human] The legacy solid toast appearance is not available anymore. df-toast always uses the subtle appearance. -->
    <df-toast [autoHide]="toast.autohide" [type]="toast.type">{{ toast.message }}</df-toast>
    <!-- TODO(df-migration toast.dynamic-type): Legacy toast type classes became a [type] binding. Verify it only produces success, info, warning, or danger. -->
    <df-toast [delay]="4000" [type]="copyMessage?.type" autoHide>
      <span class="text-nowrap">{{ copyMessage?.text }}</span>
    </df-toast>
    <!-- TODO(df-migration toast.dynamic-type): Legacy toast type classes became a [type] binding. Verify it only produces success, info, warning, or danger. -->
    <!-- TODO(df-migration toast.host-classes): df-toast has a display: contents host, so my-3 no longer affect layout. Move layout classes to a wrapper or container. -->
    <df-toast
      class="my-3"
      autoHide [type]="notification.type"
    >
      {{ notification.message }}
    </df-toast>
    <!-- TODO(df-migration toast.dynamic-class): Dynamic toast classes were not migrated. Convert legacy toast-* type logic to the type input. -->
    <df-toast
      [ngClass]="{ 'toast-warning': isWarning, 'toast-success': isSuccess }"
      (closed)="remove()" autoHide
    >
      ngClass type
    </df-toast>
    <!-- TODO(df-migration toast.dynamic-class): Dynamic toast classes were not migrated. Convert legacy toast-* type logic to the type input. -->
    <!-- TODO(df-migration toast.host-classes): df-toast has a display: contents host, so mb-3 no longer affect layout. Move layout classes to a wrapper or container. -->
    <!-- TODO(df-migration toast.appearance): [human] The legacy toast was solid unless "toast.light" was true. df-toast always uses the subtle appearance; check where that value comes from. -->
    <df-toast class="mb-3" [class.toast-info]="isInfo" autoHide>Mixed bindings</df-toast>
  `,
  imports: [NgClass, DfToast]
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
