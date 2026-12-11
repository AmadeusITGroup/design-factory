import { Component, inject, Service, signal } from '@angular/core';
import {
  NgbDateStruct,
  NgbCalendar,
  NgbCalendarIslamicUmalqura,
  NgbDatepickerI18n,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { FormsModule } from '@angular/forms';

const WEEKDAYS = ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح'];
const MONTHS = [
  'محرم',
  'صفر',
  'ربيع الأول',
  'ربيع الآخر',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذو القعدة',
  'ذو الحجة'
];

@Service({ autoProvided: false })
export class IslamicI18n extends NgbDatepickerI18n {
  getMonthShortName(month: number): string {
    return MONTHS[month - 1];
  }

  getMonthFullName(month: number): string {
    return MONTHS[month - 1];
  }

  getWeekdayLabel(weekday: number): string {
    return WEEKDAYS[weekday - 1];
  }

  getDayAriaLabel(date: NgbDateStruct): string {
    return `${date.day}-${date.month}-${date.year}`;
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-islamicumalqura',
  templateUrl: './datepicker-islamicumalqura.html',
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarIslamicUmalqura },
    { provide: NgbDatepickerI18n, useClass: IslamicI18n },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerIslamicumalqura {
  private readonly calendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(null);

  selectToday() {
    this.model.set(this.calendar.getToday());
  }
}
