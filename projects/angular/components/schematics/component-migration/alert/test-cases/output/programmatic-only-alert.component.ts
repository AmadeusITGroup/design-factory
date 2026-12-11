import { DfAlert } from '@design-factory/angular/alert';
import { Component, contentChild } from '@angular/core';

@Component({
  selector: 'app-programmatic-only-alert',
  template: `<ng-content />`
})
export class ProgrammaticOnlyAlertComponent {
  readonly alert = contentChild(DfAlert);
}
