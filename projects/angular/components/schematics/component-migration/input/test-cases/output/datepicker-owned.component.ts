import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerRangeDirective } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'app-datepicker-owned',
  imports: [FormsModule, NgbDatepickerModule, DfDatepickerRangeDirective],
  template: `
    <input class="form-control" ngbDatepicker #standalone="ngbDatepicker" [(ngModel)]="date" />
    <div class="input-group">
      <input class="form-control" ngbDatepicker #popup="ngbDatepicker" />
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" type="button" (click)="popup.toggle()">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
    <div class="mb-5 w-100 d-flex flex-nowrap" dfDatepickerRange>
      <label class="form-label" for="range-from">From date</label>
      <div class="input-group w-50">
        <input class="form-control" id="range-from" #fromInput [value]="from"
          (input)="from = fromInput.value" aria-describedby="range-help" />
        <div class="input-group-append">
          <span class="input-group-text fa-light fa-long-arrow-right"></span>
        </div>
      </div>
      @if (show) {
        <div class="input-group w-50">
          <input class="form-control" id="range-to" #toInput [value]="to" (input)="to = toInput.value" />
          <div class="input-group-append">
            <button class="input-group-text fa-light fa-calendar" type="button" (click)="toInput.focus()">Focus</button>
          </div>
        </div>
      }
      <span class="form-text" id="range-help">Choose a date range.</span>
      <textarea class="form-control">Range notes</textarea>
    </div>
  `
})
export class DatepickerOwnedComponent {
  date = { year: 2026, month: 1, day: 1 };
  from = '';
  to = '';
  show = true;
}
