import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NgbDatepicker, NgbDateStruct, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  imports: [FormsModule, JsonPipe, NgbDatepicker],
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  template: `
    <button type="button" class="btn btn-outline-primary">Before datepicker</button>

    <div class="p-3">
      <ngb-datepicker
        [(ngModel)]="model"
        [startDate]="{ year: 2024, month: 4, day: 15 }"
        [minDate]="{ year: 2024, month: 4, day: 10 }"
        [maxDate]="{ year: 2024, month: 4, day: 20 }"
        [markDisabled]="markDisabled"
        [dayTemplate]="day"
        [displayMonths]="1"
        navigation="arrows"
        outsideDays="collapsed"
        [showWeekNumbers]="false"
      >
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
      </ngb-datepicker>
    </div>

    <button type="button" class="btn btn-outline-primary">After datepicker</button>
    <p>
      Selected date: <output>{{ model() | json }}</output>
    </p>
  `
})
export class LegacyDatepickerDisabledInteractions {
  readonly model = signal<NgbDateStruct | null>({ year: 2024, month: 4, day: 15 });

  readonly markDisabled = (date: NgbDateStruct) => date.year === 2024 && date.month === 4 && date.day === 16;
}
