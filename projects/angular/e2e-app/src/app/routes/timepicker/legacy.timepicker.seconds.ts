import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';

@Component({
  selector: 'e2e-timepicker-seconds',
  host: { class: 'd-block p-6' },
  template: ` <ngb-timepicker class="d-inline-block" [(ngModel)]="time" [seconds]="true" /> `,
  imports: [NgbTimepicker, FormsModule]
})
export class LegacyTimepickerSeconds {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 30 };
}
