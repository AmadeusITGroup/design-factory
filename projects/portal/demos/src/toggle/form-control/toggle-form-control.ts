import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-form-control',
  templateUrl: './toggle-form-control.html',
  imports: [DfLabel, DfToggle, ReactiveFormsModule]
})
export class DfDemoToggleFormControl {
  readonly connected = new FormControl(true, { nonNullable: true });
}
