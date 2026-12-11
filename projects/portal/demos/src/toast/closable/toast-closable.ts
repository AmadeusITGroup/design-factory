import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfToast } from '@design-factory/angular/toast';

@Component({
  selector: 'df-demo-toast-closable',
  templateUrl: './toast-closable.html',
  imports: [DfButton, DfToast]
})
export class DfDemoToastClosable {}
