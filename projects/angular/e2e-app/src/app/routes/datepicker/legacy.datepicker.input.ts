import { Component, effect, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgbDateStruct, NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';

@Component({
  imports: [NgbInputDatepicker, ReactiveFormsModule],
  template: `
    <form class="form p-3">
      <label for="input-id" class="form-label">Label</label>
      <div class="input-group">
        <input
          #idp
          type="text"
          name="dp"
          [formControl]="dateCtrl"
          ngbDatepicker
          #d="ngbDatepicker"
          (dateSelect)="idp.focus()"
          navigation="arrows"
          outsideDays="collapsed"
          [dayTemplate]="dpdt"
          id="input-id"
          class="form-control df-input-withicon"
          placeholder="Placeholder"
          [readonly]="readOnly()"
        />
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
        <div class="input-group-append">
          <button
            class="input-group-text fa-light fa-calendar"
            (click)="d.toggle()"
            type="button"
            [disabled]="disabled() || readOnly()"
            aria-label="Toggle datepicker"
          ></button>
        </div>
      </div>
    </form>
  `
})
export class LegacyDatepickerInput {
  readonly withValue = input(false);
  readonly readOnly = input(false);
  readonly disabled = input(false);

  readonly dateCtrl = new FormControl<NgbDateStruct | undefined>(undefined, { nonNullable: true });

  constructor() {
    effect(() => {
      if (this.disabled()) {
        this.dateCtrl.disable();
      } else {
        this.dateCtrl.enable();
      }
    });
    effect(() => {
      if (this.withValue()) {
        this.dateCtrl.setValue({ year: 2020, month: 1, day: 1 });
      } else {
        this.dateCtrl.setValue(undefined);
      }
    });
  }
}
