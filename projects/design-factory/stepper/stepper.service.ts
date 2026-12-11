import { Service } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface DfStepperStep {
  warning: boolean;
  completed: boolean;
  visited?: boolean;
  label: string;
  ariaControl: string;
  warningLabel?: string;
  optionalLabel?: string;
  id: string;
}

export type DfStepType = 'warning' | 'completed' | 'future' | 'visited';

export interface DfStepperNormalizedStep extends DfStepperStep {
  type: DfStepType;
}

export interface DfStepperState {
  steps: DfStepperStep[];
  active: number;
  isLinear: boolean;
  isInline: boolean;
  isVertical: boolean;
}

export interface DfStepperNormalizedState {
  steps: DfStepperNormalizedStep[];
  active: number;
  isLinear: boolean;
  isInline: boolean;
  isVertical: boolean;
}

@Service({ autoProvided: false })
export class DfStepperService {
  setFocus = false;
  private readonly _stepperState$ = new BehaviorSubject<DfStepperNormalizedState>({
    steps: [],
    active: 0,
    isLinear: false,
    isInline: false,
    isVertical: false
  });
  private _state: DfStepperNormalizedState = {
    steps: [],
    active: 0,
    isLinear: false,
    isInline: false,
    isVertical: false
  };

  // initState must be used to push new Steps to the service
  get state(): DfStepperNormalizedState {
    return this._state;
  }

  private _completedLabel = 'Completed';

  /**
   * Internal to get the completed label in the template
   */
  get completedLabel(): string {
    return this._completedLabel;
  }

  /**
   * Use this to set the completed label (i18n)
   */
  set completedLabel(label: string) {
    this._completedLabel = label;
  }

  private _warningLabel = 'Warning';

  /**
   * Internal to get the waring label in the template
   */
  get warningLabel(): string {
    return this._warningLabel;
  }

  /**
   * Use this to set the warning label (i18n)
   */
  set warningLabel(label: string) {
    this._warningLabel = label;
  }

  private _stepperAriaLabel = 'Stepper';

  /**
   * Internal to get the stepper aria label in the template
   */
  get stepperAriaLabel(): string {
    return this._stepperAriaLabel;
  }

  /**
   * Use this to set the stepper aria label (i18n)
   */
  set stepperAriaLabel(label: string) {
    this._stepperAriaLabel = label;
  }

  get stepperState$(): Observable<DfStepperNormalizedState> {
    return this._stepperState$.asObservable();
  }

  // API
  /**
   * Use this to init the list of Elements from your stepper
   *
   * Here we are not deep copying the array --> the function will change it
   */
  initStepperState(state: DfStepperState) {
    // normalize the steps here
    this._state = this.normalizeState(state);
    this.dispatchStepperState();
  }

  /**
   * Use this to normalize the state of the stepper (completed, warning, current, future)
   * @param state
   * @returns
   */
  normalizeState(state: DfStepperState): DfStepperNormalizedState {
    const stepsList: DfStepperNormalizedStep[] = [];
    for (let i = 0; i < state.steps.length; i++) {
      if (state.steps[i].warning) {
        stepsList.push({ ...state.steps[i], type: 'warning' });
      } else if (state.steps[i].completed) {
        stepsList.push({ ...state.steps[i], type: 'completed' });
      } else if (i === state.active || state.steps[i].visited) {
        stepsList.push({ ...state.steps[i], type: 'visited', visited: true });
      } else {
        stepsList.push({ ...state.steps[i], type: 'future', visited: false });
      }
    }
    return { ...state, steps: stepsList };
  }

  /**
   * TODO make it customizable
   * @param index - index of the step
   * @returns - string of the step number to display
   */
  getStepNumberLabel(index: number): string {
    return `${index + 1}`;
  }

  resetFocus() {
    this.setFocus = false;
  }

  /**
   *
   * @param isLinear - true if the stepper is linear
   */
  setLinear(isLinear: boolean) {
    this._state.isLinear = isLinear;
    this.dispatchStepperState();
  }

  /**
   * @param isInline - true if the stepper is inline
   */
  setInline(isInline: boolean) {
    this._state.isInline = isInline;
    this.dispatchStepperState();
  }

  /**
   * @param isVertical - true if the stepper is vertical
   *
   * @since 19.1.0
   */
  setVertical(isVertical: boolean) {
    this._state.isVertical = isVertical;
    this.dispatchStepperState();
  }

  /**
   *
   * @param index - index of the step to select start at 0
   */
  selectStep(index: number) {
    if (index < 0 || index >= this._state.steps.length) {
      return;
    }
    this._state.active = index;
    this.updateStepperState();
  }

  /**
   * Same as selectStep but with focus on the step selected
   * @param index - index of the step to select start at 0
   */
  selectWithFocus(index: number) {
    if (index < 0 || index >= this._state.steps.length) {
      return;
    }
    this.setFocus = true;
    this.selectStep(index);
  }

  /**
   *
   * @param index - index of the step to complete start at 0
   */
  completeStep(index: number) {
    if (index < 0 || index >= this._state.steps.length) {
      return;
    }
    this._state.steps[index].completed = true;
    this._state.steps[index].warning = false;
    this.updateStepperState();
  }

  /**
   *
   * @param index - index of the step to complete start at 0
   */
  completeStepAndGoNext(index: number) {
    this.completeStep(index);
    this.selectStep(index + 1);
  }

  /**
   * Attention if the step was completed it will be uncompleted after.
   * @param index - index of the step to make Warning start at 0
   * @param warningLabel - label to display in the warning by default it will take the warningLabel if it exists or the label
   */
  makeWarning(index: number, warningLabel?: string) {
    if (index < 0 || index >= this._state.steps.length) {
      return;
    }
    this._state.steps[index].warning = true;
    this._state.steps[index].completed = false;
    this._state.steps[index].warningLabel = warningLabel
      ? warningLabel
      : this._state.steps[index].warningLabel
        ? this._state.steps[index].warningLabel
        : this._state.steps[index].label;
    this.updateStepperState();
  }

  /**
   *
   * @param index - index of the step to remove Warning start at 0
   */
  removeWarning(index: number) {
    if (index < 0 || index >= this._state.steps.length) {
      return;
    }
    this._state.steps[index].warning = false;
    this.updateStepperState();
  }

  private dispatchStepperState() {
    this._stepperState$.next(this._state);
  }

  private updateStepperState() {
    this._state = this.normalizeState(this._state);
    this.dispatchStepperState();
  }
}
