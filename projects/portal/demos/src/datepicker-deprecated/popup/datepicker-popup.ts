import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbCalendar,
  NgbDate,
  NgbDateStruct,
  NgbInputDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { JsonPipe } from '@angular/common';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-popup',
  templateUrl: './datepicker-popup.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, JsonPipe, NgbInputDatepicker, DfSeparator, DfLabel]
})
export class NgbdDatepickerPopup {
  private readonly ngbCalendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(null);
  readonly isDisabled = (date: NgbDate) => date.before(this.ngbCalendar.getToday());
}
