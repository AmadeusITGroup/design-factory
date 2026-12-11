import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, Service } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbDate,
  NgbCalendar,
  NgbDateParserFormatter,
  NgbDateStruct,
  NgbInputDatepicker,
  NgbDatepickerConfig,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Service({ autoProvided: false })
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  format(date: NgbDateStruct): string {
    if (date) {
      return date.day + this.DELIMITER + date.month + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-range',
  templateUrl: './datepicker-range.html',
  providers: [
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [JsonPipe, NgbInputDatepicker, DfSeparator, DfLabel]
})
export class NgbdDatepickerRange {
  private readonly calendar = inject(NgbCalendar);
  public readonly formatter = inject(NgbDateParserFormatter);
  private readonly dpConfig = inject(NgbDatepickerConfig);

  fromDate: NgbDate | null = this.calendar.getToday();
  toDate: NgbDate | null = this.calendar.getNext(this.calendar.getToday(), 'd', 10);
  hoveredDate: NgbDate | null = null;
  startDate: NgbDate | null = null;

  onDateSelection(date: NgbDate) {
    if (!this.fromDate && !this.toDate) {
      this.fromDate = date;
    } else if (this.fromDate && !this.toDate && (date.equals(this.fromDate) || date.after(this.fromDate))) {
      this.toDate = date;
    } else {
      this.toDate = null;
      this.fromDate = date;
    }
  }

  isSelected(date: NgbDate): boolean {
    return date.equals(this.fromDate) || date.equals(this.toDate);
  }

  isFrom(date: NgbDate): boolean {
    return date.equals(this.fromDate) && !date.equals(this.toDate);
  }

  isTo(date: NgbDate): boolean {
    const toDate = this.effectiveToDate();
    return !date.equals(this.fromDate) && date.equals(toDate);
  }

  isBetween(date: NgbDate): boolean {
    const toDate = this.effectiveToDate();
    return date.after(this.fromDate) && date.before(toDate);
  }

  effectiveToDate(): NgbDate | null {
    return !this.toDate && this.hoveredDate ? this.hoveredDate : this.toDate;
  }

  parseInput(previous: NgbDate | null, typed: string): NgbDate | null {
    const parsed = this.formatter.parse(typed);
    return parsed && this.calendar.isValid(NgbDate.from(parsed)) ? NgbDate.from(parsed) : previous;
  }

  toggle(date: NgbDate | null, dppop: NgbInputDatepicker) {
    this.startDate = date;
    dppop.toggle();
  }

  getNgbDpStartDate(startDate: NgbDate | null): { year: number; month: number; day?: number } {
    if (startDate !== null) {
      return {
        year: startDate.year,
        month: startDate.month,
        day: startDate.day
      };
    }
    return this.dpConfig.startDate;
  }
}
