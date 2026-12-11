import { Component, effect, inject, input } from '@angular/core';
import { DfStepperModule, DfStepperService, DfStepperStep } from '@design-factory/design-factory/stepper';

@Component({
  selector: 'app-legacy-stepper-basic',
  template: `<div dfStepper></div>`,
  imports: [DfStepperModule],
  providers: [DfStepperService],
  styles: `
    :host {
      display: block;
      padding: 5px;
    }
  `
})
export class LegacyStepperBasic {
  readonly steps: DfStepperStep[] = [
    { warning: false, completed: true, label: 'First step', ariaControl: 'stepbasic1', id: 'step-1' },
    { warning: false, completed: false, label: 'Second step', ariaControl: 'stepbasic2', id: 'step-2' },
    { warning: false, completed: false, label: 'Third step', ariaControl: 'stepbasic3', id: 'step-3' }
  ];

  readonly linear = input<boolean>(false);
  private readonly stepperService = inject(DfStepperService);

  constructor() {
    this.stepperService.initStepperState({
      active: 1,
      steps: this.steps,
      isLinear: false,
      isInline: false,
      isVertical: false
    });
    effect(() => {
      this.stepperService.setLinear(this.linear());
    });
  }
}
