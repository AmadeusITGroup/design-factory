import { Component, effect, inject, OnInit, signal } from '@angular/core';
import type {
  DfStepperNormalizedState,
  DfStepperNormalizedStep,
  DfStepperState,
  DfStepperStep
} from '@design-factory/design-factory/stepper';
import { DfStepperComponent, DfStepperService } from '@design-factory/design-factory/stepper';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { form, FormField, readonly } from '@angular/forms/signals';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-stepper-deprecated-basic',
  templateUrl: './stepper-basic.html',
  providers: [DfStepperService],
  imports: [DfStepperComponent, DfButton, DfIconButton, FormField, DfSeparator, DfInput, DfLabel]
})
export class DfdStepperDeprecatedBasic implements OnInit {
  // This should be store in a service that is providing the state itself with the API
  // active step is the current one
  // completed is for the success look (when not active)
  // isLinear and isInline are 2 options for the look
  // ariaControl must be unique and correspond to id of the content to display for each steps
  steps: DfStepperStep[] = [
    { warning: false, completed: true, label: 'First step', ariaControl: 'stepbasic1', id: 'step-1' },
    {
      warning: false,
      completed: false,
      label: 'Second step',
      ariaControl: 'stepbasic2',
      warningLabel: 'Warning',
      optionalLabel: 'Optional',
      id: 'step-2'
    },
    { warning: false, completed: false, label: 'Third step', ariaControl: 'stepbasic3', id: 'step-3' }
  ];
  stateStepper: DfStepperState = { active: 1, steps: this.steps, isLinear: false, isInline: false, isVertical: false };
  currentStepperState: DfStepperNormalizedState = {
    active: 0,
    steps: [],
    isLinear: false,
    isInline: true,
    isVertical: true
  };
  stepperService = inject(DfStepperService);

  private readonly model = signal({
    linear: false,
    inline: false,
    warningstep: false,
    numberofsteps: '3'
  });
  readonly form = form(this.model, (schemaPath) => {
    readonly(schemaPath.numberofsteps);
  });

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState = state;
      this.form.numberofsteps().value.set(state.steps.length.toString());
    });
    effect(() => {
      this.stepperService.setLinear(this.form.linear().value());
    });
    effect(() => {
      this.stepperService.setInline(this.form.inline().value());
    });
    effect(() => {
      const warningstep = this.form.warningstep().value();
      if (warningstep) {
        this.stepperService.makeWarning(1);
      } else {
        this.stepperService.removeWarning(1);
      }
    });

    const isSm = trackWindow('sm');
    effect(() => {
      this.stepperService.setVertical(!isSm());
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(this.stateStepper);
  }

  // Move this to the service ?
  // provide tests...
  addStep() {
    const number = this.currentStepperState.steps.length + 1;
    const newStep: DfStepperNormalizedStep = {
      warning: false,
      completed: false,
      label: `New step ${number}`,
      ariaControl: `stepbasic${number}`,
      type: 'future',
      id: `step-${number}`
    };
    this.currentStepperState.steps.push(newStep);
    this.stepperService.initStepperState(this.currentStepperState);
  }

  removeLastStep() {
    this.currentStepperState.steps.pop();
    if (this.currentStepperState.active > this.currentStepperState.steps.length - 1) {
      this.currentStepperState.active = this.currentStepperState.steps.length - 1;
    }
    this.stepperService.initStepperState(this.currentStepperState);
  }

  completeStep() {
    this.stepperService.completeStep(this.currentStepperState.active);
  }

  completeStepAndGoNext() {
    this.completeStep();
    this.goNext();
  }

  goNext() {
    this.stepperService.selectStep(this.currentStepperState.active + 1);
  }

  goPrevious() {
    this.stepperService.selectStep(this.currentStepperState.active - 1);
  }

  isLastStep() {
    return this.currentStepperState.active === this.currentStepperState.steps.length - 1;
  }

  isFirstStep() {
    return this.currentStepperState.active === 0;
  }

  isCurrentCompleted() {
    return this.currentStepperState.steps[this.currentStepperState.active].completed;
  }
}
