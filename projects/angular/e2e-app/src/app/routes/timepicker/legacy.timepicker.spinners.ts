import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';

@Component({
  selector: 'e2e-timepicker-spinners',
  template: `
    <ngb-timepicker [(ngModel)]="time" [spinners]="spinners" />

    <hr class="my-6" />

    <button
      type="button"
      [class.btn-primary]="spinners"
      [class.btn-danger]="!spinners"
      class="btn btn-sm m-t-1"
      (click)="toggleSpinners()"
    >
      Spinners - {{ spinners ? 'ON' : 'OFF' }}
    </button>
  `,
  imports: [NgbTimepicker, FormsModule]
})
export class LegacyTimepickerSpinners {
  time = { hour: 13, minute: 30 };
  spinners = true;

  toggleSpinners() {
    this.spinners = !this.spinners;
  }
}
