import { Component } from '@angular/core';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'e2e-timepicker-meridian',
  host: { class: 'd-block p-6' },
  template: ` <ngb-timepicker class="d-inline-block" [(ngModel)]="time" [meridian]="true" /> `,
  imports: [NgbTimepicker, FormsModule]
})
export class LegacyTimepickerMeridian {
  time = { hour: 13, minute: 30 };
}
