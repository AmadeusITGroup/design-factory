import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'e2e-timepicker-steps',
  template: `
    <ngb-timepicker
      [(ngModel)]="time"
      [seconds]="true"
      [hourStep]="hourStep"
      [minuteStep]="minuteStep"
      [secondStep]="secondStep"
    />

    <div class="row">
      <div class="col-sm-3">
        <label class="form-label" for="legacy-hour-step">Hour Step</label>
        <input id="legacy-hour-step" class="form-control form-control-sm" type="number" [(ngModel)]="hourStep" />
      </div>
      <div class="col-sm-3">
        <label class="form-label" for="legacy-minute-step">Minute Step</label>
        <input id="legacy-minute-step" class="form-control form-control-sm" type="number" [(ngModel)]="minuteStep" />
      </div>
      <div class="col-sm-3">
        <label class="form-label" for="legacy-second-step">Second Step</label>
        <input id="legacy-second-step" class="form-control form-control-sm" type="number" [(ngModel)]="secondStep" />
      </div>
    </div>
    <hr class="my-6" />
    <pre>Selected time: {{ time | json }}</pre>
  `,
  imports: [NgbTimepicker, FormsModule, JsonPipe]
})
export class LegacyTimepickerSteps {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 0 };
  hourStep = 1;
  minuteStep = 15;
  secondStep = 30;
}
