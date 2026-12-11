import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'df-demo-alert-deprecated-basic',
  templateUrl: './alert-basic.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdAlertBasic {}
