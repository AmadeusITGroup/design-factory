import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfToast, DfToastAction } from '@design-factory/angular/toast';

@Component({
  selector: 'df-demo-toast-action',
  templateUrl: './toast-action.html',
  imports: [DfButton, DfIcon, DfToast, DfToastAction]
})
export class DfDemoToastAction {}
