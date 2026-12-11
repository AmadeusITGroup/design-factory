import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-seconds',
  templateUrl: './timepicker-seconds.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfButton, DfSeparator]
})
export class DfdTimepickerDeprecatedSeconds {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 30 };
  seconds = true;

  toggleSeconds() {
    this.seconds = !this.seconds;
  }
}
