import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDatepickerConfig,
  NgbCalendar,
  NgbDate,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'df-demo-datepicker-deprecated-config',
  templateUrl: './datepicker-config.html',
  providers: [NgbDatepickerConfig, { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, NgbDatepicker]
})
export class NgbdDatepickerConfig {
  readonly model = signal<NgbDateStruct | null>(null);

  constructor() {
    const config = inject(NgbDatepickerConfig);
    const calendar = inject(NgbCalendar);
    // customize default values of datepickers used by this component tree
    config.minDate = { year: 1900, month: 1, day: 1 };
    config.maxDate = { year: 2099, month: 12, day: 31 };

    // days that don't belong to current month are not visible
    config.outsideDays = 'hidden';

    // weekends are disabled
    config.markDisabled = (date: NgbDateStruct) => calendar.getWeekday(NgbDate.from(date)!) >= 6;
  }
}
