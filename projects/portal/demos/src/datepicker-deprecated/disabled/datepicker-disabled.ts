import { Component, inject, signal } from '@angular/core';
import {
  NgbCalendar,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-disabled',
  templateUrl: './datepicker-disabled.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerDisabled {
  private readonly calendar = inject(NgbCalendar);
  readonly model = signal<NgbDateStruct | null>(this.calendar.getToday());
  readonly disabled = signal(true);

  toggleDisabled() {
    this.disabled.update((value) => !value);
  }
}
