import { TestBed } from '@angular/core/testing';
import { DfStepperService } from './stepper.service';
import type {
  DfStepperNormalizedState,
  DfStepperNormalizedStep,
  DfStepperState,
  DfStepperStep
} from './stepper.service';
import { describe, expect, it, afterEach, beforeEach, vi } from 'vitest';

describe('DfStepperService', () => {
  let service: DfStepperService;
  let stateStepperNormalized: DfStepperNormalizedState;
  let stateStepper: DfStepperState;
  const initStepperStateValue = { steps: [], active: 0, isLinear: false, isInline: false, isVertical: false };
  let steps: DfStepperStep[];
  let normalizedSteps: DfStepperNormalizedStep[];

  beforeEach(() => {
    vi.useFakeTimers();
    steps = [
      { warning: false, completed: true, label: 'Pre-authorize payment', ariaControl: 'stepvertical1', id: 'step-1' },
      { warning: false, completed: false, label: 'Check-in', ariaControl: 'stepvertical2', id: 'step-2' },
      { warning: false, completed: false, label: 'Done', ariaControl: 'stepvertical3', id: 'step-3' }
    ];
    normalizedSteps = [
      {
        warning: false,
        completed: true,
        label: 'Pre-authorize payment',
        ariaControl: 'stepvertical1',
        type: 'completed',
        id: 'step-1'
      },
      {
        warning: false,
        completed: false,
        label: 'Check-in',
        ariaControl: 'stepvertical2',
        type: 'visited',
        visited: true,
        id: 'step-2'
      },
      {
        warning: false,
        completed: false,
        label: 'Done',
        ariaControl: 'stepvertical3',
        type: 'future',
        visited: false,
        id: 'step-3'
      }
    ];
    stateStepper = { active: 1, steps: steps, isLinear: false, isInline: true, isVertical: false };
    stateStepperNormalized = { steps: normalizedSteps, active: 1, isLinear: false, isInline: true, isVertical: false };
    TestBed.configureTestingModule({ providers: [DfStepperService] });
    service = TestBed.inject(DfStepperService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should be init and normalized the state', () => {
    expect(service['_stepperState$'].getValue()).toEqual(initStepperStateValue);
    service.initStepperState(stateStepper);
    vi.runAllTicks();
    expect(service.state).toEqual(stateStepperNormalized);
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
  });

  it('should getStepNumberLabel return a number + 1 as string', () => {
    for (let i = 0; i < 11; i++) {
      expect(service.getStepNumberLabel(i)).toBe(`${i + 1}`);
    }
  });

  it('should reset focus indicator', () => {
    service.setFocus = true;
    service.resetFocus();
    expect(service.setFocus).toBeFalsy();
  });

  it('should change completedLabel', () => {
    expect(service.completedLabel).toBe('Completed');
    service.completedLabel = 'This is completed';
    expect(service.completedLabel).toBe('This is completed');
  });

  it('should change warningLabel', () => {
    expect(service.warningLabel).toBe('Warning');
    service.warningLabel = 'This is a step in Warning';
    expect(service.warningLabel).toBe('This is a step in Warning');
  });

  it('should change stepperAriaLabel', () => {
    expect(service.stepperAriaLabel).toBe('Stepper');
    service.stepperAriaLabel = 'My stepper';
    expect(service.stepperAriaLabel).toBe('My stepper');
  });

  it('should toggle linear', () => {
    service.initStepperState(stateStepper);
    service.setLinear(true);
    vi.runAllTicks();
    const expected = { ...stateStepperNormalized, isLinear: true };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    service.setLinear(false);
    vi.runAllTicks();
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
  });

  it('should toggle inline', () => {
    service.initStepperState(stateStepper);
    service.setInline(false);
    vi.runAllTicks();
    const expected = { ...stateStepperNormalized, isInline: false };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    service.setInline(true);
    vi.runAllTicks();
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
  });

  it('should toggle vertical', () => {
    service.initStepperState(stateStepper);
    service.setVertical(true);
    vi.runAllTicks();
    const expected = { ...stateStepperNormalized, isVertical: true };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    service.setVertical(false);
    vi.runAllTicks();
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
  });

  it('should select step', () => {
    service.initStepperState(stateStepper);
    service.selectStep(3);
    vi.runAllTicks();
    // Nothing change because the step index 3 is not in the stepper
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
    service.selectStep(0);
    vi.runAllTicks();
    const stepsExpected = [...normalizedSteps];
    stepsExpected[0].type = 'completed';
    stepsExpected[0].completed = true;
    stepsExpected[1].type = 'visited';
    const expected = { ...stateStepperNormalized, active: 0, steps: stepsExpected };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    expect(service.setFocus).toBeFalsy();
  });

  it('should selectWithFocus step', () => {
    service.initStepperState(stateStepper);
    service.selectWithFocus(3);
    vi.runAllTicks();
    // Nothing change because the step index 3 is not in the stepper
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
    service.selectWithFocus(0);
    vi.runAllTicks();
    const stepsExpected = [...normalizedSteps];
    stepsExpected[0].type = 'completed';
    stepsExpected[1].type = 'visited';
    const expected = { ...stateStepperNormalized, active: 0, steps: stepsExpected };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    expect(service.setFocus).toBe(true);
  });

  it('should completeStep step', () => {
    service.initStepperState(stateStepper);
    service.completeStep(3);
    vi.runAllTicks();
    // Nothing change because the step index 3 is not in the stepper
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
    service.completeStep(2);
    vi.runAllTicks();
    const stepsExpected = [...normalizedSteps];
    stepsExpected[2].type = 'completed';
    stepsExpected[2].completed = true;
    const expected = { ...stateStepperNormalized, active: 1, steps: stepsExpected };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
  });

  it('should complete Step And Go Next step', () => {
    service.initStepperState(stateStepper);
    service.completeStepAndGoNext(1);
    vi.runAllTicks();
    const stepsExpected = [...normalizedSteps];
    stepsExpected[1].type = 'completed';
    stepsExpected[1].completed = true;
    stepsExpected[2].type = 'visited';
    stepsExpected[2].visited = true;
    const expected = { ...stateStepperNormalized, active: 2, steps: stepsExpected };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
  });

  it('should make and remove Warning step', () => {
    service.initStepperState(stateStepper);
    const warningLabel = 'step 3 is in Warning';
    service.makeWarning(3, warningLabel);
    vi.runAllTicks();
    // Nothing change because the step index 3 is not in the stepper
    expect(service['_stepperState$'].getValue()).toEqual(stateStepperNormalized);
    service.makeWarning(2, warningLabel);
    vi.runAllTicks();
    const stepsExpected = [...normalizedSteps];
    stepsExpected[2].type = 'warning';
    stepsExpected[2].warning = true;
    stepsExpected[2].warningLabel = warningLabel;
    const expected = { ...stateStepperNormalized, active: 1, steps: stepsExpected };
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    service.removeWarning(3);
    vi.runAllTicks();
    expect(service['_stepperState$'].getValue()).toEqual(expected);
    service.removeWarning(2);
    vi.runAllTicks();
    stepsExpected[2].type = 'future';
    stepsExpected[2].warning = false;
    expect(service['_stepperState$'].getValue()).toEqual(expected);
  });
});
