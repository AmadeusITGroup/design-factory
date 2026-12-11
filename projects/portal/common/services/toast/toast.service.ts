import { Service, signal } from '@angular/core';
import type { DfToastType } from '@design-factory/angular/toast';

let toastCounter = 0;

/**
 * Manages the in-app toast notifications of the portal.
 *
 * Holds the list of toasts to display. The portal application renders
 * one `df-toast` per entry of `toasts` and calls `removeToast` once that toast is closed.
 *
 * @example
 * ```ts
 * export class MyComponent {
 *   private readonly toastService = inject(ToastService);
 *
 *   showSuccess() {
 *     this.toastService.addToast('Operation successful', 'success');
 *   }
 * }
 * ```
 */
@Service()
export class ToastService {
  /** Toasts currently displayed, in order of addition. Each entry has a unique `id`, its `text` and its `type`. */
  readonly toasts = signal<{ id: number; text: string; type: DfToastType }[]>([]);

  /**
   * Removes a toast from the list.
   *
   * @param id - identifier of the toast to remove, as found in `toasts`.
   */
  removeToast(id: number) {
    this.toasts.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }

  /**
   * Adds a new toast at the end of the list, with a unique identifier.
   *
   * @param text - message displayed in the toast.
   * @param type - semantic type of the toast, controlling its icon, styling and announcement urgency.
   */
  addToast(text: string, type: DfToastType) {
    const id = toastCounter++;
    this.toasts.update((toasts) => [...toasts, { id, text, type }]);
  }
}
