import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-spinners',
  templateUrl: './timepicker-spinners.html',
  imports: [NgbTimepicker, FormsModule, DfButton, DfSeparator]
})
export class DfdTimepickerDeprecatedSpinners {
  time = { hour: 13, minute: 30 };
  spinners = true;

  toggleSpinners() {
    this.spinners = !this.spinners;
  }
}
