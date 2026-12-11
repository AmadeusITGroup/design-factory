import { Component, inject, OnInit, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DfStepperNormalizedState, DfStepperState } from '@design-factory/design-factory/stepper';
import {
  DfStepperComponent,
  DfStepperDirective,
  DfStepperService,
  DfStepperStepContentDirective
} from '@design-factory/design-factory/stepper';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const INITIAL_STEPPER_STATE: DfStepperState = {
  active: 1,
  steps: [
    { warning: false, completed: true, label: 'Pre-authorize payment', ariaControl: 'stepvertical1', id: 'step-1' },
    { warning: false, completed: false, label: 'Check-in', ariaControl: 'stepvertical2', id: 'step-2' },
    { warning: false, completed: false, label: 'Done', ariaControl: 'stepvertical3', id: 'step-3' }
  ],
  isLinear: false,
  isInline: true,
  isVertical: true
};

@Component({
  selector: 'df-demo-stepper-deprecated-vertical',
  templateUrl: './stepper-vertical.html',
  providers: [DfStepperService],
  imports: [DfStepperComponent, DfStepperStepContentDirective, DfButton, DfFormField, DfLabel, DfInput]
})
export class DfdStepperDeprecatedVertical implements OnInit {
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
  readonly stepperService = inject(DfStepperService);
  readonly stepperDirective = viewChild.required(DfStepperDirective);

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState.set(state);
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(INITIAL_STEPPER_STATE);
  }
}
