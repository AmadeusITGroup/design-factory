import { Component, effect, inject, OnInit, signal } from '@angular/core';
import type {
  DfStepperNormalizedState,
  DfStepperNormalizedStep,
  DfStepperState,
  DfStepperStep
} from '@design-factory/design-factory/stepper';
import { DfStepperComponent, DfStepperService } from '@design-factory/design-factory/stepper';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField, readonly } from '@angular/forms/signals';
import { matchesMediaQuery } from '../../shared/matches-media-query';

@Component({
  selector: 'e2e-stepper-basic',
  host: { class: 'd-block p-6' },
  template: `
    <div dfStepper></div>

    <div class="mt-3 mb-2">
      @for (step of currentStepperState.steps; track step.id; let ii = $index) {
        <div role="tabpanel" [class.d-none]="currentStepperState.active !== ii" [id]="step.ariaControl">
          This is step {{ ii + 1 }}
        </div>
      }
    </div>

    <div class="mb-2 d-flex flex-column flex-sm-row justify-content-start gap-5">
      @if (!currentStepperState.isLinear && !isCurrentCompleted()) {
        <button type="button" class="btn btn-outline-primary me-auto" (click)="completeStep()">Validate step</button>
      }
      @if (!currentStepperState.isLinear) {
        <button
          type="button"
          class="btn btn-outline-primary m-sm-auto me-auto"
          (click)="goPrevious()"
          [disabled]="isFirstStep()"
        >
          Previous step
        </button>
      }
      @if (!currentStepperState.isLinear) {
        <button
          type="button"
          class="btn btn-primary ms-sm-auto me-sm-0 me-auto"
          (click)="goNext()"
          [disabled]="isLastStep()"
        >
          Next step
        </button>
      }
      @if (currentStepperState.isLinear) {
        <button
          type="button"
          class="btn btn-primary me-auto"
          (click)="completeStepAndGoNext()"
          [disabled]="isLastStep()"
        >
          Next step
        </button>
      }
    </div>

    <hr class="mt-6 mb-5" />
    <form novalidate class="form-sm">
      <div class="d-flex flex-wrap gap-7">
        <div>
          <h3 class="text-uppercase text-muted fs-6">Options</h3>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="defaultControlCheck0" [formField]="form.linear" />
            <label class="form-check-label" for="defaultControlCheck0">Make the stepper Linear</label>
          </div>
          @if (!currentStepperState.isLinear) {
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                id="defaultControlCheck1"
                [formField]="form.warningstep"
              />
              <label class="form-check-label" for="defaultControlCheck1">Make the step 2 warning</label>
            </div>
          }
          <div class="d-flex align-items-center mt-3">
            <label for="readOnlyNumberOfsteps" class="form-label text-nowrap">Number of steps</label>
            <button
              type="button"
              class="btn btn-outline-primary btn-sm df-btn-icononly mb-2 mb-md-0 me-2 ms-2 flex-shrink-0 fal fa-minus"
              aria-label="Remove step"
              [disabled]="currentStepperState.steps.length <= 3"
              (click)="removeLastStep()"
            ></button>
            <input
              class="form-control form-control-sm w-auto text-center px-2"
              id="readOnlyNumberOfsteps"
              type="text"
              [formField]="form.numberofsteps"
              size="1"
            />
            <button
              type="button"
              class="btn btn-outline-primary btn-sm df-btn-icononly mb-2 mb-md-0 me-2 ms-2 flex-shrink-0 fal fa-plus"
              aria-label="Connect to bluethooth"
              (click)="addStep()"
              [disabled]="currentStepperState.steps.length >= 9"
            ></button>
          </div>
        </div>
        <div>
          <h3 class="text-uppercase text-muted fs-6">Layout</h3>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="defaultControlCheck3" [formField]="form.inline" />
            <label class="form-check-label" for="defaultControlCheck3">Inline</label>
          </div>
        </div>
      </div>
    </form>
  `,
  providers: [DfStepperService],
  imports: [DfStepperComponent, FormField]
})
export class LegacyStepperInteractive implements OnInit {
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

    const isSm = matchesMediaQuery('(min-width: 576px)');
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
