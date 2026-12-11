import { Component, ViewChild } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-programmatic-close-alert',
  template: `<ngb-alert #alert>Programmatic alert</ngb-alert>`,
  imports: [NgbAlert]
})
export class ProgrammaticCloseAlertComponent {
  @ViewChild('alert') alert!: NgbAlert;
  closed = false;

  closeAlert() {
    this.alert.close().subscribe(() => {
      this.closed = true;
    });
  }
}
