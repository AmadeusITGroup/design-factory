import { Component, inject, OnInit, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DfStepperNormalizedState, DfStepperState } from '@design-factory/design-factory/stepper';
import {
  DfStepperComponent,
  DfStepperDirective,
  DfStepperService,
  DfStepperStepContentDirective
} from '@design-factory/design-factory/stepper';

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
  selector: 'e2e-stepper-vertical',
  host: { class: 'd-block p-6' },
  template: `
    <h3>Check in</h3>

    <div dfStepper>
      <ng-template dfStepperStepContent="0" let-index="index" let-service="service">
        Your pre-authorized payment is ready.
        <div class="d-flex justify-content-end">
          <button type="button" class="btn btn-primary" (click)="service.completeStepAndGoNext(index)">
            Next step
          </button>
        </div>
      </ng-template>
      <ng-template dfStepperStepContent="1" let-state="state" let-index="index" let-service="service">
        <form novalidate autocomplete="off">
          <div class="mb-5">
            <label class="form-label" for="stepper-payment-amount">Payment Amount (USD)</label>
            <input class="form-control" id="stepper-payment-amount" value="965.00" />
          </div>
          <div class="mb-5">
            <label for="stepper-payment-method" class="form-label mb-3">Last name</label>
            <select id="stepper-payment-method" class="form-control form-select mb-2">
              <option selected value="1">Debit Card</option>
              <option value="2">Credit Card</option>
            </select>
          </div>
        </form>
        <div class="d-flex justify-content-end">
          @if (!state.isLinear) {
            <button type="button" class="btn btn-outline-primary ms-auto" (click)="service.selectStep(index - 1)">
              Previous step
            </button>
          }
          <button type="button" class="btn btn-primary ms-5" (click)="service.completeStepAndGoNext(index)">
            Next step
          </button>
        </div>
      </ng-template>
    </div>

    <div class="mt-3">
      <button
        type="button"
        class="btn btn-outline-primary"
        (click)="stepperService.setLinear(!currentStepperState().isLinear)"
      >
        @if (currentStepperState().isLinear) {
          <span>Make it non linear</span>
        }
        @if (!currentStepperState().isLinear) {
          <span>Make it linear</span>
        }
      </button>
    </div>
  `,
  providers: [DfStepperService],
  imports: [DfStepperComponent, DfStepperStepContentDirective]
})
export class LegacyStepperVertical implements OnInit {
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
