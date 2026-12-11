import { Component, computed, inject, Service, signal, ViewEncapsulation } from '@angular/core';
import { DfToast, type DfToastType } from '@design-factory/angular/toast';

type Notification = {
  type: DfToastType;
  message: string;
};

@Service()
export class DfDemoNotificationsService {
  private readonly _notifications = signal<Notification[]>([
    {
      type: 'warning',
      message: 'Your session will expire in 5 minutes.'
    },
    {
      type: 'danger',
      message: 'An error occurred while processing your request.'
    }
  ]);
  readonly notifications = this._notifications.asReadonly();
  readonly count = computed(() => this._notifications().length);

  close(notification: Notification) {
    this._notifications.update((notifications) => notifications.filter((n) => n !== notification));
  }
}

@Component({
  selector: 'df-demo-notifications',
  template: `
    <div class="d-flex flex-column gap-3 notification-center">
      @for (notification of notifications(); track notification) {
        <df-toast
          [type]="notification.type"
          closable
          ariaCloseButtonLabel="Close this notification"
          (closed)="close(notification)"
        >
          {{ notification.message }}
        </df-toast>
      }
      @if (notifications().length === 0) {
        <div class="text-center text-muted px-5">No notifications</div>
      }
    </div>
  `,
  imports: [DfToast],
  styles: `
    .notification-center .df-toast {
      inline-size: 100%;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class DfDemoNotifications {
  private readonly notificationsService = inject(DfDemoNotificationsService);
  readonly notifications = this.notificationsService.notifications;

  close(notification: Notification) {
    this.notificationsService.close(notification);
  }
}
