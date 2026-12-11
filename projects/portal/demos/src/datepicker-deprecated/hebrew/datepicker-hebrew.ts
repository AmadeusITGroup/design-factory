import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbCalendar,
  NgbCalendarHebrew,
  NgbDate,
  NgbDatepickerI18n,
  NgbDatepickerI18nHebrew,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'df-demo-datepicker-deprecated-hebrew',
  templateUrl: './datepicker-hebrew.html',
  styles: [
    `
      .hebrew-day {
        text-align: right;
        padding: 0.25rem 0.65rem 0.25rem 0.25rem;
        border-radius: 0.25rem;
        display: inline-block;
        height: 2.75rem;
        width: 2.75rem;
      }
      .gregorian-num {
        font-size: 0.5rem;
        direction: ltr;
      }
    `
  ],
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarHebrew },
    { provide: NgbDatepickerI18n, useClass: NgbDatepickerI18nHebrew },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerHebrew {
  private readonly calendar = inject(NgbCalendar);
  public readonly i18n = inject(NgbDatepickerI18n);

  readonly model = signal<NgbDateStruct | null>(null);

  readonly dayTemplateData = (date: NgbDateStruct) => ({
    gregorian: (this.calendar as NgbCalendarHebrew).toGregorian(NgbDate.from(date)!)
  });

  selectToday() {
    this.model.set(this.calendar.getToday());
  }
}
