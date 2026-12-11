import { DfLabel } from '@design-factory/angular/form-field';
import { Component, Directive, ElementRef, forwardRef, inject, Service, signal } from '@angular/core';
import {
  DfDatepickerKeyboardService,
  DfDatepickerRangeDirective,
  DfDatepickerRangeService
} from '@design-factory/design-factory/datepicker';
import { DfButton } from '@design-factory/angular/button';
import {
  NgbDateParserFormatter,
  NgbDateStruct,
  NgbDate,
  NgbDatepickerConfig,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { JsonPipe } from '@angular/common';
import { NgbDropdown, NgbDropdownAnchor, NgbDropdownMenu } from '@ng-bootstrap/ng-bootstrap/dropdown';
import { NgbDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { Placement } from '@ng-bootstrap/ng-bootstrap';

@Service({ autoProvided: false })
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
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

  format(date: NgbDateStruct): string {
    if (date) {
      return date.day + this.DELIMITER + date.month + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Directive({
  selector: '[dfDemoDatepickerRangeAnchor]',
  providers: [{ provide: NgbDropdownAnchor, useExisting: forwardRef(() => DfDemoDatepickerRangeAnchor) }]
})
export class DfDemoDatepickerRangeAnchor {
  readonly dropdown = inject(NgbDropdown);
  readonly nativeElement = inject(ElementRef).nativeElement;
}

@Component({
  selector: 'df-demo-datepicker-deprecated-range-single',
  templateUrl: './datepicker-range-single.html',
  providers: [
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },
    { provide: 'DfDatepickerRangeService2', useClass: DfDatepickerRangeService },
    DfDatepickerRangeService,
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [
    JsonPipe,
    NgbDatepicker,
    DfDatepickerRangeDirective,
    NgbDropdown,
    NgbDropdownMenu,
    DfDemoDatepickerRangeAnchor,
    DfButton,
    DfLabel
  ]
})
export class NgbdDatepickerRangeSingle {
  readonly isDisabled = signal(false);
  // TODO refactor this after migration of ng-bootstrap to BS5 and popper
  // This will be more easy to handle
  readonly myPlacement: Placement[] = ['bottom-start', 'top-start'];

  public readonly dfDatepickerRS1 = inject(DfDatepickerRangeService);
  private readonly dpConfig = inject(NgbDatepickerConfig);

  getNgbDpStartDate(startDate: NgbDate | null): { year: number; month: number; day?: number } {
    if (startDate) {
      return {
        year: startDate.year,
        month: startDate.month,
        day: startDate.day
      };
    }
    return this.dpConfig.startDate;
  }

  toggleDisabled() {
    this.isDisabled.update((current) => !current);
  }
}
