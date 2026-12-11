import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbDatepicker, NgbDateStruct, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  imports: [FormsModule, NgbDatepicker],
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  template: `
    <button type="button" class="btn btn-outline-primary">Before datepicker</button>

    <div id="datepicker-variants" class="d-flex flex-wrap gap-4 p-3">
      <section aria-labelledby="week-numbers-heading">
        <h2 id="week-numbers-heading" class="fs-6">Week numbers</h2>
        <ngb-datepicker
          [ngModel]="date"
          [startDate]="date"
          [dayTemplate]="day"
          [displayMonths]="1"
          navigation="arrows"
          outsideDays="collapsed"
          [showWeekNumbers]="true"
        />
      </section>

      <section aria-labelledby="select-navigation-heading">
        <h2 id="select-navigation-heading" class="fs-6">Month and year selects</h2>
        <ngb-datepicker
          [ngModel]="date"
          [startDate]="date"
          [dayTemplate]="day"
          [displayMonths]="1"
          navigation="select"
          outsideDays="collapsed"
          [showWeekNumbers]="false"
        />
      </section>

      <section aria-labelledby="two-months-heading">
        <h2 id="two-months-heading" class="fs-6">Two months</h2>
        <ngb-datepicker
          [ngModel]="date"
          [startDate]="date"
          [dayTemplate]="day"
          [displayMonths]="2"
          navigation="arrows"
          outsideDays="collapsed"
          [showWeekNumbers]="false"
        />
      </section>
    </div>

    <button type="button" class="btn btn-outline-primary">After datepicker</button>

    <ng-template #day let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
      <div
        class="df-datepicker-date"
        [class.df-datepicker-date-disabled]="disabled"
        [class.df-datepicker-date-focused]="focused"
        [class.df-datepicker-date-selected]="selected"
      >
        {{ date.day }}
      </div>
    </ng-template>
  `
})
export class LegacyDatepickerVariants {
  readonly date: NgbDateStruct = { year: 2024, month: 4, day: 15 };
}
