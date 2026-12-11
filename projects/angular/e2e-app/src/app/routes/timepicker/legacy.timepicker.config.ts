import { Component, inject } from '@angular/core';
import { NgbTimepicker, NgbTimepickerConfig, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'e2e-timepicker-config',
  template: `
    <p>This timepicker uses customized default values.</p>

    <ngb-timepicker [(ngModel)]="time" />
  `,
  providers: [NgbTimepickerConfig],
  imports: [NgbTimepicker, FormsModule]
})
export class LegacyTimepickerConfig {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 0 };

  constructor() {
    const config = inject(NgbTimepickerConfig);
    // customize default values of ratings used by this component tree
    config.seconds = true;
    config.spinners = false;
  }
}
