import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/angular/buttongroup/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NonStandaloneCheckboxComponent } from './non-standalone-checkbox.component';

@NgModule({
  declarations: [NonStandaloneCheckboxComponent],
  imports: [ReactiveFormsModule, DfCheckbox, DfCheckboxButton, DfCheckboxButtonGroup, DfFormField]
})
export class NonStandaloneCheckboxModule {}
