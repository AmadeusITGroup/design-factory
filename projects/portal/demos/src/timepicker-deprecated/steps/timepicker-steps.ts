import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-timepicker-deprecated-steps',
  templateUrl: './timepicker-steps.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfSeparator, DfFormField, DfLabel, DfInput]
})
export class DfdTimepickerDeprecatedSteps {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 0 };
  hourStep = 1;
  minuteStep = 15;
  secondStep = 30;
}
