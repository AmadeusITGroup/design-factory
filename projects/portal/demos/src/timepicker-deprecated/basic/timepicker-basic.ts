import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-basic',
  templateUrl: './timepicker-basic.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfSeparator]
})
export class DfdTimepickerDeprecatedBasic {
  time = { hour: 13, minute: 30 };
}
