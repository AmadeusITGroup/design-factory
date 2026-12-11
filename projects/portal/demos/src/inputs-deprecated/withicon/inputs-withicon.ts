import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgbDateStruct, NgbInputDatepicker, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { compatForm } from '@angular/forms/signals/compat';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-inputs-deprecated-withicon',
  templateUrl: './inputs-withicon.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [NgbInputDatepicker, ReactiveFormsModule, FormField]
})
export class DfdInputsWithIconComponent {
  readonly model = signal('');
  readonly formText = form(this.model);
  readonly model2 = signal('');
  readonly formText2 = form(this.model2);

  readonly dateCtrl = new FormControl<NgbDateStruct | undefined>(undefined, { nonNullable: true });
  private readonly modelDateForm = signal(new FormControl<NgbDateStruct | undefined>(undefined, { nonNullable: true }));
  readonly dateForm = compatForm(this.modelDateForm);
}
