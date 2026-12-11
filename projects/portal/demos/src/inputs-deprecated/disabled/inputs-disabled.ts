import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { NgbDateStruct, NgbInputDatepicker, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'df-demo-inputs-deprecated-disabled',
  templateUrl: './inputs-disabled.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [NgbInputDatepicker, FormsModule, DfButton]
})
export class NgbdInputsDisabled {
  readonly fieldDisabled = signal(true);
  readonly model1 = signal<NgbDateStruct | undefined>(undefined);

  toggleDisabled() {
    this.fieldDisabled.update((v) => !v);
  }
}
