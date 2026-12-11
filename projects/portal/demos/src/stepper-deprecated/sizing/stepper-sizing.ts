import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DfStepperNormalizedState, DfStepperState } from '@design-factory/design-factory/stepper';
import { DfStepperComponent, DfStepperService } from '@design-factory/design-factory/stepper';
import { form, FormField } from '@angular/forms/signals';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSeparator } from '@design-factory/angular/separator';

const INITIAL_STEPPER_STATE: DfStepperState = {
  active: 1,
  steps: [
    { warning: false, completed: true, label: 'Pre-authorize payment', ariaControl: 'stepsizing1', id: 'step-1' },
    { warning: false, completed: false, label: 'Check-in', ariaControl: 'stepsizing2', id: 'step-2' },
    { warning: false, completed: false, label: 'Done', ariaControl: 'stepsizing3', id: 'step-3' }
  ],
  isLinear: false,
  isInline: false,
  isVertical: false
};

@Component({
  selector: 'df-demo-stepper-deprecated-sizing',
  templateUrl: './stepper-sizing.html',
  providers: [DfStepperService],
  imports: [DfStepperComponent, FormField, DfSeparator]
})
export class DfdStepperDeprecatedSizes implements OnInit {
  // This should be store in a service that is providing the state itself with the API
  // active step is the current one
  // completed is for the success look (when not active)
  // isLinear and isInline are 2 options for the look
  // ariaControl must be unique and correspond to id of the content to display for each steps
  readonly currentStepperState = signal<DfStepperNormalizedState>({
    active: 0,
    steps: [],
    isLinear: false,
    isInline: true,
    isVertical: true
  });
  readonly inline = signal(false);
  readonly inlineForm = form(this.inline);

  private readonly stepperService = inject(DfStepperService);

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState.set(state);
    });
    effect(() => {
      this.stepperService.setInline(this.inlineForm().value());
    });
    const isSm = trackWindow('sm');
    effect(() => {
      this.stepperService.setVertical(!isSm());
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(INITIAL_STEPPER_STATE);
  }
}
