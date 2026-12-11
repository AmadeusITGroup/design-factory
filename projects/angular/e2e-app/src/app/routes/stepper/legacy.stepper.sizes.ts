import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DfStepperNormalizedState, DfStepperState } from '@design-factory/design-factory/stepper';
import { DfStepperComponent, DfStepperService } from '@design-factory/design-factory/stepper';
import { form, FormField } from '@angular/forms/signals';
import { matchesMediaQuery } from '../../shared/matches-media-query';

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
  selector: 'e2e-stepper-sizing',
  host: { class: 'd-block p-6' },
  template: `
    <div class="d-flex flex-column gap-5" data-testid="stepper-sizes">
      <div dfStepper class="df-stepper-sm"></div>
      <div dfStepper></div>
      <div dfStepper class="df-stepper-lg"></div>
    </div>

    <div class="mt-3 mb-2">
      @for (step of currentStepperState().steps; track step; let ii = $index) {
        <div role="tabpanel" [class.d-none]="currentStepperState().active !== ii" [id]="step.ariaControl">
          This is step {{ ii + 1 }}
        </div>
      }
    </div>
    <hr class="my-6" />
    <form novalidate>
      <div class="col-4">
        <h3 class="text-uppercase text-muted fs-6">Layout</h3>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="sizeControlCheck0" [formField]="inlineForm" />
          <label class="form-check-label" for="sizeControlCheck0">Inline</label>
        </div>
      </div>
    </form>
  `,
  providers: [DfStepperService],
  imports: [DfStepperComponent, FormField]
})
export class LegacyStepperSizes implements OnInit {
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
    const isSm = matchesMediaQuery('(min-width: 576px)');
    effect(() => {
      this.stepperService.setVertical(!isSm());
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(INITIAL_STEPPER_STATE);
  }
}
