import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

interface IAlert {
  id: number;
  type: string;
  message: string;
}

@Component({
  selector: 'df-demo-alert-deprecated-card',
  templateUrl: './card-alert.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdCardAlert {
  readonly alerts: IAlert[] = [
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
    }
  ];
}
