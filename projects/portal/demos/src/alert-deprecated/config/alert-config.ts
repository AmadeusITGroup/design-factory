import { Component, inject } from '@angular/core';
import { NgbAlert, NgbAlertConfig } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'df-demo-alert-deprecated-config',
  templateUrl: './alert-config.html',
  // add NgbAlertConfig  to the component providers
  providers: [NgbAlertConfig],
  imports: [NgbAlert]
})
export class NgbdAlertConfig {
  constructor() {
    const alertConfig = inject(NgbAlertConfig);
    // customize default values of alerts used by this component tree
    alertConfig.type = 'success';
    alertConfig.dismissible = false;
  }
}
