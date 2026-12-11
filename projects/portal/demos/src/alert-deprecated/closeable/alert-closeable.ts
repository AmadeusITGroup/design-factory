import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

interface IAlert {
  id: number;
  type: string;
  message?: string;
}

@Component({
  selector: 'df-demo-alert-deprecated-closeable',
  templateUrl: './alert-closeable.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdAlertCloseable {
  readonly alerts = signal<IAlert[]>([
    {
      id: 1,
      type: 'success',
      message: 'This is a success alert'
    },
    {
      id: 2,
      type: 'info',
      message: 'This is an info alert'
    },
    {
      id: 3,
      type: 'warning',
      message: 'This is a warning alert'
    },
    {
      id: 4,
      type: 'danger',
      message: 'This is an error alert'
    },
    {
      id: 5,
      type: 'tip',
      message: 'This is a tip'
    },
    {
      id: 6,
      type: 'tip'
    }
  ]);
  private readonly backup = this.alerts().map((alert: IAlert) => Object.assign({}, alert));

  public closeAlert(alert: IAlert) {
    this.alerts.update((alerts) => {
      alerts.splice(alerts.indexOf(alert), 1);
      return alerts;
    });
  }

  public reset() {
    this.alerts.set(this.backup.map((alert: IAlert) => Object.assign({}, alert)));
  }
}
