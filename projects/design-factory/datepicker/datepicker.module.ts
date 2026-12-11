import { NgModule } from '@angular/core';
import { NgbDatepickerModule, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap/dropdown';
import { DfAdvancedInputModule } from '@design-factory/design-factory/advanced-input';
import { DfDatepickerKeyboardService } from './datepicker-keyboard-nav.service';
import { DfDatepickerRangeDirective } from './datepicker-range.directive';

@NgModule({
  imports: [NgbDropdownModule, DfDatepickerRangeDirective],
  exports: [NgbDatepickerModule, DfAdvancedInputModule, DfDatepickerRangeDirective, NgbDropdownModule],
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }]
})
export class DfDatePickerModule {}
