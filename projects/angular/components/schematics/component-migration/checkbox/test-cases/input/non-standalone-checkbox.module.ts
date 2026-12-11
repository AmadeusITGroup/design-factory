import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NonStandaloneCheckboxComponent } from './non-standalone-checkbox.component';

@NgModule({
  declarations: [NonStandaloneCheckboxComponent],
  imports: [ReactiveFormsModule]
})
export class NonStandaloneCheckboxModule {}
