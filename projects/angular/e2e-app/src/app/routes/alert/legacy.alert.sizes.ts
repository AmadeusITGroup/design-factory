import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-alert-legacy-sizes',
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfInsertIconDirective, NgbAlert],
  template: `
    <ngb-alert type="warning" dfInsertAlertIcon class="df-alert-sm">Alert</ngb-alert>
    <ngb-alert type="warning" dfInsertAlertIcon>Alert</ngb-alert>
    <ngb-alert type="warning" dfInsertAlertIcon class="df-alert-lg">Alert</ngb-alert>
  `
})
export class AlertLegacySizes {}
