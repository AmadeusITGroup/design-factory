import { Component, inject, Service, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbDateAdapter,
  NgbDateStruct,
  NgbDateParserFormatter,
  NgbCalendar,
  NgbDatepicker,
  NgbInputDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Service({ autoProvided: false })
export class CustomAdapter extends NgbDateAdapter<string> {
  readonly DELIMITER = '-';

  fromModel(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  toModel(date: NgbDateStruct): string {
    if (date) {
      return date.day + this.DELIMITER + date.month + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Service({ autoProvided: false })
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[1], 10),
        month: parseInt(date[0], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  format(date: NgbDateStruct): string {
    if (date) {
      return date.month + this.DELIMITER + date.day + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-adapter',
  templateUrl: './datepicker-adapter.html',
  // NOTE: For this example we are only providing current component, but probably
  // NOTE: you will want to provide your main App Module
  providers: [
    { provide: NgbDateAdapter, useClass: CustomAdapter },
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, NgbDatepicker, NgbInputDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerAdapter {
  private readonly ngbCalendar = inject(NgbCalendar);
  private readonly dateAdapter = inject(NgbDateAdapter<string>);

  readonly model1 = signal<string | null>(null);
  readonly model2 = signal<string | null>(null);

  get today() {
    return this.dateAdapter.toModel(this.ngbCalendar.getToday());
  }
}
