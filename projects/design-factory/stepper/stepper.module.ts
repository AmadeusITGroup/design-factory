import { NgModule } from '@angular/core';
import { DfStepperDirective, DfStepperStepDirective } from './stepper.directive';
import { DfStepperComponent, DfStepperStepContentDirective } from './stepper.component';

@NgModule({
  imports: [DfStepperDirective, DfStepperStepDirective, DfStepperComponent, DfStepperStepContentDirective],
  exports: [DfStepperDirective, DfStepperStepDirective, DfStepperComponent, DfStepperStepContentDirective]
})
export class DfStepperModule {}
