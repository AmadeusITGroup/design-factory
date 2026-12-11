import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbInputDatepicker, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-multiple',
  templateUrl: './datepicker-multiple.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, NgbInputDatepicker, DfSeparator]
})
export class NgbdDatepickerMultiple {
  displayMonths = 1;
  navigation = 'arrows';
  showWeekNumbers = false;
  outsideDays = 'collapsed';
}
