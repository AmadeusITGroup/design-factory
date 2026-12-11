import { Component, inject } from '@angular/core';
import { DfToast } from '@design-factory/angular/toast';
import { ToastService } from '@design-factory/df-portal-common/services/toast';

@Component({
  selector: 'df-demo-toast-container',
  imports: [DfToast],
  template: `<div class="df-demo-toast-stack end-0 p-5 p-sm-6 d-flex flex-column align-items-end">
    @for (toast of toastsService.toasts(); track toast.id) {
      <df-toast [type]="toast.type" autoHide [delay]="3000" (closed)="toastsService.removeToast(toast.id)">{{
        toast.text
      }}</df-toast>
    }
  </div>`,
  styles: [
    `
      .df-demo-toast-stack {
        position: fixed;
        top: 112px;
        z-index: 1090;
        width: max-content;
        max-width: 100%;
        pointer-events: none;
        gap: var(--df-spacing-6);
        @media (max-width: 991px) {
          top: 84px;
        }
      }
    `
  ]
})
export class ToastContainerComponent {
  toastsService = inject(ToastService);
}
