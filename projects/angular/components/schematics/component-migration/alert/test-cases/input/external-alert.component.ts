import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-external-alert',
  template: `
    <ngb-alert dfInsertAlertIcon>External alert</ngb-alert>
    <ngb-toast dfInsertToastIcon>Toast still needs the icon directive</ngb-toast>
  `,
  imports: [DfInsertIconDirective, NgbAlert]
})
export class ExternalAlertComponent {}
