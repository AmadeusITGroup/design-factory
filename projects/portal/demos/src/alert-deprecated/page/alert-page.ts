import { Component, signal } from '@angular/core';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

interface IAlert {
  id: number;
  type: string;
  message: string;
  displayAlert: boolean;
}

@Component({
  selector: 'df-demo-alert-deprecated-page',
  templateUrl: './alert-page.html',
  imports: [
    DfInsertIconDirective,
    NgbAlert,
    DfAppContainer,
    DfTopNavBrand,
    DfTopNav,
    DfTopNavNavigation,
    DfTopNavNavigationLink
  ]
})
export class DfdAlertPage {
  readonly alerts = signal<IAlert[]>([
    {
      id: 1,
      type: 'success',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    },
    {
      id: 2,
      type: 'info',
      message: `Heads up! This alert needs your attention, but it's not super important.`,
      displayAlert: false
    },
    {
      id: 3,
      type: 'warning',
      message: `Warning! Better check yourself, you're no looking too good.`,
      displayAlert: false
    },
    {
      id: 4,
      type: 'danger',
      message: 'Oh snap! Change a few things up and try submitting again.',
      displayAlert: false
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

  public displayAlertWithGivenType(type: string) {
    this.alerts.update((alerts) => alerts.map((alert) => ({ ...alert, displayAlert: alert.type === type })));
  }
}
