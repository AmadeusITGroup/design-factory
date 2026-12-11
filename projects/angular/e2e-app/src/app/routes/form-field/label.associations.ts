import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfSeparator } from '@design-factory/angular/separator';
import { CustomCheckboxComponent } from '../../shared/custom-checkbox.component';

@Component({
  imports: [ReactiveFormsModule, FormField, DfFormField, DfLabel, DfInput, DfSeparator, CustomCheckboxComponent],
  template: `
    <div class="grid-layout">
      <h3>Label Associations without a form field</h3>
      <div>
        <df-label required for="custom-input" size="lg">Custom input</df-label>
        <input type="text" aria-required="true" id="custom-input" />
      </div>
      <div>
        <df-label [for]="dfInputStandlaone">DF input</df-label>
        <input dfInput required dfSize="lg" #dfInputStandlaone />
      </div>
      <div>
        <df-label [for]="dfInputFormControl">DF input FormControl</df-label>
        <input dfInput dfSize="lg" #dfInputFormControl [formControl]="formControlInput" />
      </div>
      <div>
        <df-label [for]="dfInputSignalForm">DF input SignalForm</df-label>
        <input dfInput dfSize="lg" #dfInputSignalForm [formField]="formInput" />
      </div>
      <div>
        <df-label [for]="customCheckbox">Custom checkbox</df-label>
        <app-custom-checkbox #customCheckbox required size="lg">Do you accept the terms?</app-custom-checkbox>
      </div>
      <div>
        <df-label [for]="customCheckboxFormControl">Custom checkbox FormControl</df-label>
        <app-custom-checkbox #customCheckboxFormControl size="lg" [formControl]="formCheckboxControl"
          >Do you accept the terms?</app-custom-checkbox
        >
      </div>
      <div>
        <df-label [for]="customCheckboxSignalForm">Custom checkbox SignalForm</df-label>
        <app-custom-checkbox #customCheckboxSignalForm size="lg" [formField]="formCheckbox"
          >Do you accept the terms?</app-custom-checkbox
        >
      </div>
      <df-separator />
      <h3>Label Associations with a form field</h3>
      <df-form-field size="lg">
        <df-label>DF input</df-label>
        <input dfInput required />
      </df-form-field>
      <df-form-field size="lg">
        <df-label>DF input Form Control</df-label>
        <input dfInput [formControl]="formControlInput" />
      </df-form-field>
      <df-form-field size="lg">
        <df-label>DF input SignalForm</df-label>
        <input dfInput [formField]="formInput" />
      </df-form-field>
      <df-form-field size="lg">
        <df-label>Custom checkbox</df-label>
        <app-custom-checkbox required>Do you accept the terms?</app-custom-checkbox>
      </df-form-field>
      <df-form-field size="lg">
        <df-label>Custom checkbox FormControl</df-label>
        <app-custom-checkbox [formControl]="formCheckboxControl">Do you accept the terms?</app-custom-checkbox>
      </df-form-field>
      <df-form-field size="lg">
        <df-label>Custom checkbox SignalForm</df-label>
        <app-custom-checkbox [formField]="formCheckbox">Do you accept the terms?</app-custom-checkbox>
      </df-form-field>
    </div>
  `,
  styles: `
    .grid-layout {
      display: flex;
      width: 500px;
      flex-direction: column;
      padding: var(--df-spacing-3);
      gap: var(--df-spacing-5);
    }
    h3 {
      margin: 0;
    }
  `
})
export class LabelAssociations {
  private readonly model = signal('');
  readonly formInput = form(this.model, (schemaPath) => {
    required(schemaPath);
  });
  readonly formControlInput = new FormControl('', Validators.required);

  private readonly modelCheckbox = signal(false);
  readonly formCheckbox = form(this.modelCheckbox, (schemaPath) => {
    required(schemaPath);
  });
  readonly formCheckboxControl = new FormControl(false, Validators.required);
}
