import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDateStruct,
  NgbCalendar,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-basic',
  templateUrl: './datepicker-basic.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerBasic {
  private readonly calendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(this.calendar.getToday());

  selectToday(dp: NgbDatepicker) {
    const today = this.calendar.getToday();
    this.model.set(today);
    dp.navigateTo(today);
  }
}
