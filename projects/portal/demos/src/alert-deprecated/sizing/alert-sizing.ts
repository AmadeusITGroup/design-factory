import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'df-demo-alert-deprecated-sizing',
  templateUrl: './alert-sizing.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdAlertSizes {
  readonly alerts = signal<Array<IAlert>>([
    {
      id: 1,
      type: 'success',
      size: 'default',
      message: 'This is a success alert',
      displayAlert: true
    },
    {
      id: 2,
      type: 'warning',
      size: 'default',
      message: 'This is a warning alert',
      displayAlert: true
    },
    {
      id: 3,
      type: 'info',
      size: 'default',
      message: 'This is an info alert',
      displayAlert: true
    },
    {
      id: 4,
      type: 'danger',
      size: 'default',
      message: 'This is an error alert',
      displayAlert: true
    },
    {
      id: 13,
      type: 'tip',
      size: 'default',
      message: 'This is a tip',
      displayAlert: true
    },
    {
      id: 5,
      type: 'success',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is a success alert',
      displayAlert: true
    },
    {
      id: 6,
      type: 'warning',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is a warning alert',
      displayAlert: true
    },
    {
      id: 7,
      type: 'info',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is an info alert',
      displayAlert: true
    },
    {
      id: 8,
      type: 'danger',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is an error alert',
      displayAlert: true
    },
    {
      id: 14,
      type: 'tip',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is a tip',
      displayAlert: true
    },
    {
      id: 9,
      type: 'success',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is a success alert',
      displayAlert: true
    },
    {
      id: 10,
      type: 'warning',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is a warning alert',
      displayAlert: true
    },
    {
      id: 11,
      type: 'info',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is an info alert',
      displayAlert: true
    },
    {
      id: 12,
      type: 'danger',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is an error alert',
      displayAlert: true
    },
    {
      id: 15,
      type: 'tip',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is a tip',
      displayAlert: true
    }
  ]);

  readonly alertsPage = signal<Array<IAlert>>([
    {
      id: 1,
      type: 'success',
      size: 'default',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    },
    {
      id: 2,
      type: 'success',
      size: 'small',
      class: 'df-alert-sm',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    },
    {
      id: 3,
      type: 'success',
      size: 'large',
      class: 'df-alert-lg',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    }
  ]);

  readonly backup = signal<Array<IAlert>>(this.alerts().map((alert: IAlert) => Object.assign({}, alert)));
  readonly backupPage = signal<Array<IAlert>>(this.alertsPage().map((alert: IAlert) => Object.assign({}, alert)));

  public closeAlert(alert: IAlert) {
    this.alerts.update((alerts) => {
      alerts.splice(alerts.indexOf(alert), 1);
      return alerts;
    });
  }

  public closePageAlert(alert: IAlert) {
    this.alertsPage.update((alertsPage) => {
      alertsPage.splice(alertsPage.indexOf(alert), 1);
      return alertsPage;
    });
  }

  public reset() {
    this.alertsPage.set(this.backupPage().map((alert: IAlert) => Object.assign({}, alert)));
    this.alerts.set(this.backup().map((alert: IAlert) => Object.assign({}, alert)));
  }

  public displayAlertWithGivenSize(size: string) {
    this.reset();
    const filteredAlerts: IAlert[] = this.alertsPage().filter((alert) => alert.size === size);
    if (filteredAlerts.length > 0) {
      filteredAlerts[0].displayAlert = true;
    }
  }
}

export interface IAlert {
  id: number;
  type: string;
  size: string;
  class?: string;
  message: string;
  displayAlert: boolean;
}
