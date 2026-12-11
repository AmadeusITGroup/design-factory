import { Component, Directive, ElementRef, forwardRef, inject, Service, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  DfDatepickerRangeDirective,
  DfDatepickerRangeService,
  DfDatepickerKeyboardService
} from '@design-factory/design-factory/datepicker';
import {
  NgbDateParserFormatter,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { NgbDropdown, NgbDropdownAnchor, NgbDropdownMenu } from '@ng-bootstrap/ng-bootstrap/dropdown';

@Directive({
  selector: '[dfRangeAnchor]',
  providers: [{ provide: NgbDropdownAnchor, useExisting: forwardRef(() => RangeAnchor) }]
})
class RangeAnchor {
  readonly dropdown = inject(NgbDropdown);
  readonly nativeElement = inject(ElementRef).nativeElement;
}

@Service({ autoProvided: false })
class RangeDateParserFormatter extends NgbDateParserFormatter {
  parse(value: string): NgbDateStruct | null {
    if (!value) {
      return null;
    }
    const [day, month, year] = value.split('/').map(Number);
    return { day, month, year };
  }

  format(date: NgbDateStruct | null): string {
    return date ? `${date.day}/${date.month}/${date.year}` : '';
  }
}

@Component({
  imports: [JsonPipe, DfDatepickerRangeDirective, NgbDatepicker, NgbDropdown, NgbDropdownMenu, RangeAnchor],
  providers: [
    DfDatepickerRangeService,
    { provide: NgbDateParserFormatter, useClass: RangeDateParserFormatter },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  styleUrl: './datepicker.range.scss',
  template: `
    <div class="datepicker-range-demo">
      <section class="datepicker-range-example">
        <form autocomplete="off">
          <div
            class="w-100"
            ngbDropdown
            #dropdown="ngbDropdown"
            placement="bottom-start top-start"
            autoClose="outside"
            container="body"
            (openChange)="range.openChange($event)"
          >
            <div class="w-100 d-flex flex-nowrap">
              <label for="range-from" class="form-label w-50 mb-3">From date:</label>
              <label for="range-to" class="form-label w-50 mb-3">To date:</label>
            </div>
            <div class="mb-5 w-100 d-flex flex-nowrap" dfDatepickerRange dfRangeAnchor>
              <div class="input-group w-50">
                <input
                  id="range-from"
                  #from
                  class="form-control"
                  placeholder="DD/MM/YYYY"
                  [value]="range.fromDateAsStr"
                  (input)="range.updateFrom(from.value)"
                  [disabled]="disabled()"
                />
                <div class="input-group-append">
                  <span class="input-group-text fa-light fa-long-arrow-right"></span>
                </div>
              </div>
              <div class="input-group w-50">
                <input
                  id="range-to"
                  #to
                  class="form-control"
                  placeholder="DD/MM/YYYY"
                  [value]="range.toDateAsStr"
                  (input)="range.updateTo(to.value)"
                  [disabled]="disabled()"
                />
                <div class="input-group-append">
                  <button
                    type="button"
                    class="input-group-text"
                    #toggle
                    (click)="range.toggle(dropdown, toggle, calendar)"
                    [disabled]="disabled()"
                    aria-label="Toggle datepicker"
                  >
                    <span class="fal fa-calendar" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </div>
            <div ngbDropdownMenu class="df-datepicker-range-dropdown">
              <ngb-datepicker
                #calendar="ngbDatepicker"
                class="show"
                [startDate]="range.fromDate || { year: 2024, month: 4, day: 15 }"
                [displayMonths]="2"
                [dayTemplate]="day"
                navigation="arrows"
                outsideDays="collapsed"
                [showWeekNumbers]="false"
                (dateSelect)="range.onDateSelection($event)"
              />
              <ng-template #day let-date let-disabled="disabled" let-focused="focused">
                <div
                  class="df-datepicker-date"
                  [class.df-datepicker-date-disabled]="disabled"
                  [class.df-datepicker-date-focused]="focused"
                  [class.df-datepicker-date-selected]="range.isSelected(date)"
                  [class.df-datepicker-date-from]="range.isFrom(date)"
                  [class.df-datepicker-date-to]="range.isTo(date)"
                  [class.df-datepicker-date-between]="range.isBetween(date)"
                  (mouseenter)="range.hoveredDate = date"
                  (mouseleave)="range.hoveredDate = null"
                >
                  {{ date.day }}
                </div>
              </ng-template>
            </div>
          </div>
        </form>
      </section>
      <div class="range-demo-controls">
        <button type="button" class="btn btn-primary my-5" (click)="disabled.set(!disabled())">
          {{ disabled() ? 'Enable' : 'Disable' }} the Datepicker range
        </button>
        <label>
          <input
            #autoClose
            type="checkbox"
            [checked]="range.isClosingOnToDate"
            (change)="range.isClosingOnToDate = autoClose.checked"
          />
          Close after selecting the end date
        </label>
        <pre>From date model: {{ range.fromDate | json }}</pre>
        <pre>To date model: {{ range.toDate | json }}</pre>
      </div>
    </div>
  `
})
export class LegacyDatepickerRange {
  readonly disabled = signal(false);
  readonly range = inject(DfDatepickerRangeService);
}
