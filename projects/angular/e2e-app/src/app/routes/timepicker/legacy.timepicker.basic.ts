import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';

@Component({
  selector: 'e2e-timepicker-basic',
  host: { class: 'd-block p-6' },
  template: ` <ngb-timepicker class="d-inline-block" [(ngModel)]="time" /> `,
  imports: [NgbTimepicker, FormsModule]
})
export class LegacyTimepickerBasic {
  time = { hour: 13, minute: 30 };
}
