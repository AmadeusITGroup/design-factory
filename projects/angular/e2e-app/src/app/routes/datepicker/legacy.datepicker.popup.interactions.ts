import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbInputDatepicker, NgbDateStruct, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  imports: [FormsModule, NgbInputDatepicker],
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  template: `
    <button type="button" class="btn btn-outline-primary">Before datepicker</button>

    <form id="datepicker-example" class="p-3" style="min-height: 24rem" autocomplete="off">
      <label class="form-label" for="datepicker-popup">Date to pick</label>
      <div class="input-group">
        <input
          id="datepicker-popup"
          #dateInput
          class="form-control df-input-withicon"
          placeholder="YYYY-MM-DD"
          name="date"
          [(ngModel)]="model"
          ngbDatepicker
          #dp="ngbDatepicker"
          [displayMonths]="1"
          navigation="arrows"
          outsideDays="collapsed"
          [showWeekNumbers]="false"
          [dayTemplate]="day"
          (dateSelect)="dateInput.focus()"
        />
        <div class="input-group-append">
          <button class="input-group-text fa-light fa-calendar" (click)="dp.toggle()" type="button">
            <span class="visually-hidden">Toggle datepicker</span>
          </button>
        </div>
      </div>
      <ng-template #day let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
        <div
          class="df-datepicker-date"
          [class.df-datepicker-date-disabled]="disabled"
          [class.df-datepicker-date-focused]="focused"
          [class.df-datepicker-date-selected]="selected"
          role="link"
        >
          {{ date.day }}
        </div>
      </ng-template>
    </form>

    <button type="button" class="btn btn-outline-primary">After datepicker</button>
  `
})
export class LegacyDatepickerPopupInteractions {
  readonly model = signal<NgbDateStruct | null>({ year: 2024, month: 4, day: 15 });
}
