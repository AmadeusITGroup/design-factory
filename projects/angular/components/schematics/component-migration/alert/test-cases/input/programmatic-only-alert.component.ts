import { Component, contentChild } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-programmatic-only-alert',
  template: `<ng-content />`
})
export class ProgrammaticOnlyAlertComponent {
  readonly alert = contentChild(NgbAlert);
}
