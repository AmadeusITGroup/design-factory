import { Component } from '@angular/core';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';

@Component({
  template: `
    <div class="col-lg-3">
      <label class="form-label" for="datepicker-popup">Date to pick</label>
      <div class="input-group">
        <input
          id="datepicker-popup"
          #dpin
          class="form-control df-input-withicon"
          placeholder="YYYY-MM-DD"
          aria-label="Date"
          name="dp"
          ngbDatepicker
          #dp="ngbDatepicker"
          [displayMonths]="1"
          [navigation]="'arrows'"
          [outsideDays]="'collapsed'"
          [showWeekNumbers]="false"
          [dayTemplate]="dpdt"
          (dateSelect)="dpin.focus()"
          container="body"
          datepickerClass="design-factory-v2"
        />
        <div class="input-group-append">
          <button class="input-group-text fa-light fa-calendar" (click)="dp.toggle()" type="button">
            <span class="visually-hidden">Toggle datepicker</span>
          </button>
        </div>
      </div>
    </div>
    <ng-template #dpdt let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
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
  `,
  imports: [NgbInputDatepicker]
})
export class LegacyNamespaceDatepickerInput {}
