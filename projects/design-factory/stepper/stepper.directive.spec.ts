import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OnInit, Component, inject, viewChild } from '@angular/core';
import { DfStepperDirective } from './stepper.directive';
import { NgTemplateOutlet } from '@angular/common';
import { DfStepperNormalizedState, DfStepperService, DfStepperState, DfStepperStep } from './stepper.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { describe, expect, it, beforeEach } from 'vitest';

@Component({
  template: `
    <ng-template #myStepperLine>
      <div class="df-stepper-line-wrapper">
        <div class="df-stepper-line">
          <div class="df-stepper-horizontal-line"></div>
        </div>
        <div class="df-stepper-line d-none d-sm-flex">
          <div class="flex-grow-1"></div>
        </div>
      </div>
    </ng-template>

    <div class="df-stepper mb-2" dfStepperLogic aria-label="my non linear stepper demo 1">
      @for (step of currentStepperState.steps; track step; let i = $index) {
        <button
          #stepbasic
          class="btn btn-link df-stepper-step"
          [attr.aria-controls]="step.ariaControl"
          (click)="stepperService.selectStep(i)"
        >
          <div>
            <span aria-hidden="true">{{ stepperService.getStepNumberLabel(i) }}</span>
          </div>
          <div class="d-none d-sm-flex mt-1 align-items-center">
            <span class="df-stepper-label">{{ step.label }}</span>
            @if (step.completed) {
              <span class="visually-hidden">{{ stepperService.completedLabel }}</span>
            }
          </div>
        </button>
        @if (i < currentStepperState.steps.length - 1) {
          <ng-container [ngTemplateOutlet]="myStepperLine"></ng-container>
        }
      }
    </div>
    <div class="d-block d-sm-none text-primary mb-2">
      <span class="df-stepper-label">{{ currentStepperState.steps[currentStepperState.active].label }}</span>
    </div>
  `,
  imports: [DfStepperDirective, NgTemplateOutlet],
  providers: [DfStepperService]
})
class TestComponent implements OnInit {
  steps: DfStepperStep[] = [
    { warning: false, completed: true, label: 'First step', ariaControl: 'stepbasic1', id: 'step-1' },
    { warning: false, completed: false, label: 'Second step', ariaControl: 'stepbasic2', id: 'step-2' },
    { warning: false, completed: false, label: 'Third step', ariaControl: 'stepbasic3', id: 'step-3' }
  ];
  stateStepper: DfStepperState = { active: 1, steps: this.steps, isLinear: false, isInline: false, isVertical: false };

  currentStepperState!: DfStepperNormalizedState;
  readonly stepperService = inject(DfStepperService);
  readonly stepperDirective = viewChild.required(DfStepperDirective);

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState = state;
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(this.stateStepper);
  }
}

describe('Stepper directive api is correctly working', () => {
  let fixture: ComponentFixture<TestComponent>;
  let directive: DfStepperDirective;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [DfStepperService]
    });
    fixture = TestBed.createComponent(TestComponent);
    await fixture.whenStable();
    // After detectChanges because it it taken dynamically after
    directive = fixture.componentInstance.stepperDirective();
  });

  it('Should get the correct number of steps', () => {
    expect(directive.getSteps().length).toBe(3);
  });
});
