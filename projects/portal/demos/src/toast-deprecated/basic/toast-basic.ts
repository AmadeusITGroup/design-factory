import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'df-demo-toast-deprecated-basic',
  templateUrl: './toast-basic.html',
  imports: [DfInsertIconDirective, NgbToast]
})
export class NgbdToastDeprecatedBasic {}
