import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-meridian',
  templateUrl: './timepicker-meridian.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfButton, DfSeparator]
})
export class DfdTimepickerDeprecatedMeridian {
  time = { hour: 13, minute: 30 };
  meridian = true;

  toggleMeridian() {
    this.meridian = !this.meridian;
  }
}
