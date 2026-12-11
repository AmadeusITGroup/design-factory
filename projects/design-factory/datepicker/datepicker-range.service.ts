import { inject, Service } from '@angular/core';
import { NgbCalendar, NgbDate, NgbDateParserFormatter, NgbDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { NgbDropdown } from '@ng-bootstrap/ng-bootstrap/dropdown';

@Service()
export class DfDatepickerRangeService {
  fromDate: NgbDate | null = null;
  toDate: NgbDate | null = null;
  hoveredDate: NgbDate | null = null;
  fromDateAsStr = '';
  toDateAsStr = '';
  startDate: NgbDate | null = null;
  getFocusBack: HTMLInputElement | HTMLButtonElement | null = null;
  dropDown?: NgbDropdown;
  isClosingOnToDate = true;
  datepicker: NgbDatepicker | null = null;

  private readonly calendar = inject(NgbCalendar);
  private readonly formatter = inject(NgbDateParserFormatter);

  onDateSelection(date: NgbDate) {
    if (!this.fromDate && !this.toDate) {
      this.fromDate = date;
      this.fromDateAsStr = this.formatter.format(this.fromDate);
    } else if (this.fromDate && !this.toDate && (date.equals(this.fromDate) || date.after(this.fromDate))) {
      this.toDate = date;
      this.toDateAsStr = this.formatter.format(this.toDate);
      if (this.isClosingOnToDate && this.dropDown) {
        this.dropDown.close();
      }
    } else {
      this.toDate = null;
      this.toDateAsStr = '';
      this.fromDate = date;
      this.fromDateAsStr = this.formatter.format(this.fromDate);
    }
  }

  setFocus() {
    if (this.datepicker) {
      this.datepicker.focus();
    }
  }

  returnFocus() {
    if (this.getFocusBack !== null) {
      this.getFocusBack.focus();
    }
  }

  openChange(event: boolean) {
    if (event) {
      this.setFocus();
    } else {
      this.returnFocus();
    }
  }

  toggle(
    dropDown: NgbDropdown,
    element: HTMLInputElement | HTMLButtonElement | null = null,
    datepicker: NgbDatepicker | null = null
  ) {
    this.getFocusBack = element;
    this.dropDown = dropDown;
    this.datepicker = datepicker;
    dropDown.toggle();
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

  effectiveToDate(): NgbDate | null | undefined {
    return !this.toDate && this.hoveredDate ? this.hoveredDate : this.toDate;
  }

  parseInput(previous: NgbDate | null, typed: string): NgbDate | null {
    const parsed = this.formatter.parse(typed);
    return parsed && this.calendar.isValid(NgbDate.from(parsed)) ? NgbDate.from(parsed) : previous;
  }

  updateFrom(typed: string) {
    this.fromDate = this.parseInput(this.fromDate, typed);
    this.fromDateAsStr = this.formatter.format(this.fromDate);
  }

  updateTo(typed: string) {
    this.toDate = this.parseInput(this.toDate, typed);
    this.toDateAsStr = this.formatter.format(this.toDate);
  }
}
