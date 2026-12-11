import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-legacy-alert-basic',
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfInsertIconDirective, NgbAlert],
  template: `
    @if (!closed) {
      <ngb-alert dfInsertAlertIcon (closed)="closed = true">Alert basic</ngb-alert>
    }
  `
})
export class LegacyAlertBasic {
  closed = false;
}
