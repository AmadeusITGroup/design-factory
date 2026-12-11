import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-control-flow-alert',
  template: `
    @switch (status) {
      @case ('admin') {
        <ngb-alert dfInsertAlertIcon type="info">Contact your admin.</ngb-alert>
      }
    }
  `,
  imports: [DfInsertIconDirective, NgbAlert]
})
export class ControlFlowAlertComponent {
  status = 'admin';
}
