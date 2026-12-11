import { InjectionToken, Signal } from '@angular/core';

/**
 * Injection token that exposes group state to projected checkboxes.
 * Needed to break circular dependency between `DfCheckbox` and `DfCheckboxGroup`.
 * @internal
 */
export const ɵDfCheckboxGroupToken = new InjectionToken<{
  disabled: Signal<boolean>;
  childrenInvalid: Signal<boolean>;
  allChildrenChecked: Signal<boolean>;
  indeterminate: Signal<boolean>;
  setAllChildren(checked: boolean): void;
  markTouched(): void;
}>('DfCheckboxGroup');
