import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  NgbCalendar,
  NgbDate,
  NgbDateNativeAdapter,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'df-demo-datepicker-deprecated-demo-overview',
  template: `
    <div class="mb-3">
      <div class="h3">Vacations</div>
      <p>
        from
        <strong>{{ adapter.toModel(fromDate) | date: 'mediumDate' }}</strong>
        to
        <strong>{{ adapter.toModel(toDate ? toDate : hoveredDate) | date: 'mediumDate' }}</strong>
      </p>
    </div>

    <ng-template #dayTemplate let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
      <div
        class="df-datepicker-date"
        [dfTooltip]="getTooltip(date)"
        [class.holiday]="!!isHoliday(date)"
        [class.df-datepicker-date-disabled]="disabled"
        [class.df-datepicker-date-focused]="focused"
        [class.df-datepicker-date-selected]="isFrom(date) || isTo(date)"
        [class.df-datepicker-date-from]="isFrom(date)"
        [class.df-datepicker-date-to]="isTo(date)"
        [class.df-datepicker-date-between]="isBetween(date)"
        (mouseenter)="hoveredDate = date"
        (mouseleave)="hoveredDate = null"
      >
        {{ date.day }}
      </div>
    </ng-template>

    <ngb-datepicker
      (dateSelect)="onDateSelection($event)"
      [dayTemplate]="dayTemplate"
      [markDisabled]="markDisabled"
      [showWeekNumbers]="false"
      [navigation]="'arrows'"
      [minDate]="today"
      [outsideDays]="'collapsed'"
      [displayMonths]="2"
    />
  `,
  styles: [
    `
      .faded:not(.holiday) {
        background-color: rgba(2, 117, 216, 0.5);
        border-radius: 0;
      }
      .holiday,
      .holiday.df-datepicker-date-disabled,
      .holiday:hover {
        color: white;
        background-color: coral;
      }
    `
  ],
  providers: [NgbDateNativeAdapter, { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [NgbDatepicker, DfTooltip, DatePipe]
})
export class NgbdDatepickerDemoOverview {
  today: NgbDate;

  hoveredDate: NgbDate | null = null;

  fromDate: NgbDate | null;
  toDate: NgbDate | null;

  holidays: { month: number; day: number; text: string }[] = [
    { month: 1, day: 1, text: 'New Years Day' },
    { month: 3, day: 30, text: 'Good Friday (hi, Alsace!)' },
    { month: 5, day: 1, text: 'Labour Day' },
    { month: 5, day: 5, text: 'V-E Day' },
    { month: 7, day: 14, text: 'Bastille Day' },
    { month: 8, day: 15, text: 'Assumption Day' },
    { month: 11, day: 1, text: 'All Saints Day' },
    { month: 11, day: 11, text: 'Armistice Day' },
    { month: 12, day: 25, text: 'Christmas Day' }
  ];

  private readonly calendar = inject(NgbCalendar);
  public readonly adapter = inject(NgbDateNativeAdapter);

  constructor() {
    this.markDisabled = this.markDisabled.bind(this);
    this.today = this.calendar.getToday();
    this.fromDate = this.getFirstAvailableDate(this.today);
    this.toDate = this.getFirstAvailableDate(this.calendar.getNext(this.today, 'd', 15));
  }

  isHoliday(date: NgbDate): string {
    const holiday = this.holidays.find((h) => h.day === date.day && h.month === date.month);
    return holiday ? holiday.text : '';
  }

  markDisabled(dateStruct: NgbDateStruct, current?: { month: number; year: number }): boolean {
    const date = NgbDate.from(dateStruct)!;
    return this.isHoliday(date) !== '' || (this.isWeekend(date) && date.month === current?.month);
  }

  onDateSelection(date: NgbDate) {
    if (!this.fromDate && !this.toDate) {
      this.fromDate = date;
    } else if (this.fromDate && !this.toDate && (date.after(this.fromDate) || date.equals(this.fromDate))) {
      this.toDate = date;
    } else {
      this.toDate = null;
      this.fromDate = date;
    }
  }

  getTooltip(date: NgbDate): string {
    const holidayTooltip = this.isHoliday(date);

    if (holidayTooltip) {
      return holidayTooltip;
    } else if (this.isRange(date) && !this.isWeekend(date)) {
      return 'Vacations!';
    } else {
      return '';
    }
  }

  getFirstAvailableDate(date: NgbDate): NgbDate {
    while (this.isWeekend(date) || this.isHoliday(date)) {
      date = this.calendar.getNext(date, 'd', 1);
    }
    return date;
  }

  isWeekend(date: NgbDate): boolean {
    return this.calendar.getWeekday(date) >= 6;
  }

  isRange(date: NgbDate): boolean {
    return date.equals(this.fromDate) || date.equals(this.toDate) || this.isBetween(date);
  }

  isBetween(date: NgbDate): boolean {
    const toDate = this.effectiveToDate();
    return date.after(this.fromDate) && date.before(toDate);
  }

  isFrom(date: NgbDate): boolean {
    return this.fromDate !== null && this.fromDate.equals(date);
  }

  isTo(date: NgbDate): boolean {
    const toDate = this.effectiveToDate();
    return toDate !== null && toDate.equals(date);
  }

  effectiveToDate(): NgbDate | null {
    return !this.toDate && this.hoveredDate ? this.hoveredDate : this.toDate;
  }
}
