import { DfAddonEnd, DfInput, DfInputGroup, DfTextArea } from '@design-factory/angular/input';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfButton } from '@design-factory/angular/button';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ExternalInputComponent } from './external-input.component';

@NgModule({
  declarations: [ExternalInputComponent],
  imports: [ReactiveFormsModule, DfAddonEnd, DfButton, DfFormField, DfHint, DfInput, DfInputGroup, DfLabel, DfTextArea]
})
export class ExternalInputModule {}
