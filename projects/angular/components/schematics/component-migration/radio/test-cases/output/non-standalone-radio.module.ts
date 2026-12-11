import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NonStandaloneRadioComponent } from './non-standalone-radio.component';

@NgModule({
  declarations: [NonStandaloneRadioComponent],
  imports: [ReactiveFormsModule, DfRadio, DfRadioGroup, DfFormField, DfLabel]
})
export class NonStandaloneRadioModule {}
