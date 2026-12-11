import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { apply, form, FormField } from '@angular/forms/signals';
import type { AngularState } from '@design-factory/angular/internals';
import type { SliderWidget } from '@design-factory/core/components/slider';
import { describe, expect, it, vi } from 'vitest';
import { DfRangeSlider } from './range-slider';
import { rangeBounds } from './range-slider-validation';
import { provideDfSliderConfig } from './slider.config';

@Component({
  imports: [DfRangeSlider],
  template: `<df-range-slider [value]="value()" (valueChange)="onValueChange($event)" />`
})
class RangeSliderHost {
  readonly slider = viewChild.required(DfRangeSlider);
  readonly value = signal([20, 80]);
  readonly valueChanged = vi.fn();

  onValueChange(value: number[]): void {
    this.value.set(value);
    this.valueChanged(value);
  }
}

@Component({
  imports: [DfRangeSlider],
  template: `<df-range-slider [(value)]="value" />`
})
class TwoWayRangeSliderHost {
  readonly slider = viewChild.required(DfRangeSlider);
  readonly value = signal([20, 80]);
}

@Component({
  imports: [DfRangeSlider, ReactiveFormsModule],
  template: `<df-range-slider [formControl]="control" />`
})
class ReactiveRangeSliderHost {
  readonly control = new FormControl([20, 80], { nonNullable: true });
  readonly slider = viewChild.required(DfRangeSlider);
}

@Component({
  imports: [DfRangeSlider, FormsModule],
  template: `<df-range-slider [(ngModel)]="value" />`
})
class TemplateDrivenRangeSliderHost {
  readonly value = signal([20, 80]);
  readonly slider = viewChild.required(DfRangeSlider);
}

@Component({
  imports: [DfRangeSlider, FormField],
  template: `<df-range-slider [formField]="sliderForm.slider" />`
})
class SignalRangeSliderHost {
  readonly model = signal({ slider: [20, 80] });
  readonly minimum = signal<number | undefined>(10);
  readonly maximum = signal<number | undefined>(90);
  readonly sliderForm = form(this.model, (schemaPath) => {
    apply(
      schemaPath.slider,
      rangeBounds(() => ({ min: this.minimum(), max: this.maximum() }))
    );
  });
  readonly slider = viewChild.required(DfRangeSlider);
}

describe('DfRangeSlider', () => {
  const getHandles = (fixture: { nativeElement: HTMLElement }): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('[role="slider"]'));
  const getState = (component: DfRangeSlider): AngularState<SliderWidget> =>
    (component as unknown as { state: AngularState<SliderWidget> }).state;

  it('focuses the lowest-valued handle', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', [20, 80]);
    await fixture.whenStable();

    fixture.componentInstance.focus();
    await fixture.whenStable();

    expect(document.activeElement).toBe(getHandles(fixture)[0]);
  });

  it('focuses the lowest-valued handle even when handles have crossed over', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    // Written in original (unsorted) order: index 0 is 80, index 1 is 20. The rendered order follows
    // sortedHandles(), so the lowest value (20) is still the first handle in the DOM.
    fixture.componentRef.setInput('value', [80, 20]);
    await fixture.whenStable();

    fixture.componentInstance.focus();
    await fixture.whenStable();

    const handles = getHandles(fixture);
    expect(document.activeElement).toBe(handles[0]);
    expect(handles[0].getAttribute('aria-valuenow')).toBe('20');
  });

  it('removes every handle from the tab order and ignores focus() when disabled', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', [20, 80]);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    const handles = getHandles(fixture);
    expect(handles.map((handle) => handle.getAttribute('tabindex'))).toEqual(['-1', '-1']);

    fixture.componentInstance.focus();
    await fixture.whenStable();

    expect(handles).not.toContain(document.activeElement);
  });

  it('uses an array value model', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', [20, 80]);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toEqual([20, 80]);
    expect(getHandles(fixture).map((handle) => handle.getAttribute('aria-valuenow'))).toEqual(['20', '80']);
  });

  it('synchronizes clamped values back to the model', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('max', 100);
    fixture.componentRef.setInput('value', [20, 150]);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toEqual([20, 100]);
    expect(getHandles(fixture).map((handle) => handle.getAttribute('aria-valuenow'))).toEqual(['20', '100']);
  });

  it('normalizes a nullish form value to a single zero value', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', null);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toEqual([0]);
    expect(getHandles(fixture).map((handle) => handle.getAttribute('aria-valuenow'))).toEqual(['0']);
  });

  it('keeps range constraints on the range component', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('minRange', 30);
    fixture.componentRef.setInput('maxRange', 50);
    fixture.componentRef.setInput('pushRange', true);
    await fixture.whenStable();

    expect(fixture.componentInstance.minRange()).toBe(30);
    expect(fixture.componentInstance.maxRange()).toBe(50);
    expect(fixture.componentInstance.pushRange()).toBe(true);
  });

  it('resets non-numeric range bounds to the core defaults', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('min', 20);
    fixture.componentRef.setInput('max', 80);
    await fixture.whenStable();

    fixture.componentRef.setInput('min', [20, 80]);
    fixture.componentRef.setInput('max', undefined);
    await fixture.whenStable();

    const state = getState(fixture.componentInstance);
    expect(fixture.componentInstance.min()).toBeUndefined();
    expect(fixture.componentInstance.max()).toBeUndefined();
    expect(state.min()).toBe(0);
    expect(state.max()).toBe(100);
  });

  it('uses the configured aria label for each sorted handle', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideDfSliderConfig({
          ariaLabel: (index) => (index === 0 ? 'Minimum' : 'Maximum')
        })
      ]
    });

    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', [20, 80]);
    await fixture.whenStable();

    expect(getHandles(fixture).map((handle) => handle.getAttribute('aria-label'))).toEqual(['Minimum', 'Maximum']);
  });

  it('exposes a per-handle ariaLabelledBy without a fallback to the associated label', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', [20, 80]);
    fixture.componentRef.setInput('ariaLabelledBy', (index: number) => (index === 0 ? 'minId' : 'maxId'));
    await fixture.whenStable();

    expect(getHandles(fixture).map((handle) => handle.getAttribute('aria-labelledby'))).toEqual(['minId', 'maxId']);
  });

  it('emits valueChange when the range model changes', async () => {
    const fixture = TestBed.createComponent(RangeSliderHost);
    await fixture.whenStable();

    fixture.componentInstance.slider().value.set([30, 70]);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toEqual([30, 70]);
    expect(fixture.componentInstance.valueChanged).toHaveBeenCalledOnce();
    expect(fixture.componentInstance.valueChanged).toHaveBeenCalledWith([30, 70]);
  });

  it('supports two-way binding through value', async () => {
    const fixture = TestBed.createComponent(TwoWayRangeSliderHost);
    await fixture.whenStable();

    fixture.componentInstance.slider().value.set([30, 70]);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([30, 70]);

    fixture.componentInstance.value.set([40, 60]);
    await fixture.whenStable();
    expect(fixture.componentInstance.slider().value()).toEqual([40, 60]);
  });

  it('integrates with reactive forms', async () => {
    const fixture = TestBed.createComponent(ReactiveRangeSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    expect(slider.value()).toEqual([20, 80]);

    fixture.componentInstance.control.setValue([25, 75]);
    await fixture.whenStable();
    expect(slider.value()).toEqual([25, 75]);

    slider.value.set([30, 70]);
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toEqual([30, 70]);
  });

  it('integrates with template-driven forms', async () => {
    const fixture = TestBed.createComponent(TemplateDrivenRangeSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    expect(slider.value()).toEqual([20, 80]);

    fixture.componentInstance.value.set([25, 75]);
    await fixture.whenStable();
    expect(slider.value()).toEqual([25, 75]);

    slider.value.set([30, 70]);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([30, 70]);
  });

  it('integrates with signal forms and emits touch when a handle loses focus', async () => {
    const fixture = TestBed.createComponent(SignalRangeSliderHost);
    await fixture.whenStable();

    fixture.componentInstance.sliderForm.slider().value.set([25, 75]);
    await fixture.whenStable();
    expect(fixture.componentInstance.slider().value()).toEqual([25, 75]);

    fixture.componentInstance.slider().value.set([30, 70]);
    await fixture.whenStable();
    expect(fixture.componentInstance.sliderForm.slider().value()).toEqual([30, 70]);

    expect(fixture.componentInstance.sliderForm.slider().touched()).toBe(false);

    // Any handle losing focus marks the control as touched, including a move to a sibling handle.
    const handles = getHandles(fixture);
    handles[0].dispatchEvent(new FocusEvent('blur', { relatedTarget: handles[1] }));
    await fixture.whenStable();
    expect(fixture.componentInstance.sliderForm.slider().touched()).toBe(true);
  });

  it('re-clamps every handle and synchronizes the model when a bound tightens', async () => {
    const fixture = TestBed.createComponent(DfRangeSlider);
    fixture.componentRef.setInput('value', [20, 80]);
    await fixture.whenStable();

    const state = getState(fixture.componentInstance);
    expect(fixture.componentInstance.value()).toEqual([20, 80]);
    expect(state.values()).toEqual([20, 80]);

    fixture.componentRef.setInput('max', 60);
    await fixture.whenStable();
    expect(state.max()).toBe(60);
    expect(state.values()).toEqual([20, 60]);
    expect(fixture.componentInstance.value()).toEqual([20, 60]);

    fixture.componentRef.setInput('min', 30);
    await fixture.whenStable();
    expect(state.min()).toBe(30);
    expect(state.values()).toEqual([30, 60]);
    expect(fixture.componentInstance.value()).toEqual([30, 60]);
  });
});

describe('rangeBounds', () => {
  const getState = (component: DfRangeSlider): AngularState<SliderWidget> =>
    (component as unknown as { state: AngularState<SliderWidget> }).state;

  it('binds validator bounds to the slider and synchronizes clamped values', async () => {
    const fixture = TestBed.createComponent(SignalRangeSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    const state = getState(slider);
    const field = fixture.componentInstance.sliderForm.slider;

    // The validators publish the bounds as field metadata, which the slider receives through its inputs.
    expect(slider.min()).toBe(10);
    expect(slider.max()).toBe(90);
    expect(field().valid()).toBe(true);

    field().value.set([5, 95]);
    await fixture.whenStable();

    expect(field().value()).toEqual([10, 90]);
    expect(slider.value()).toEqual([10, 90]);
    expect(state.values()).toEqual([10, 90]);
    expect(field().valid()).toBe(true);
  });

  it('restores the core defaults when the validator bounds are removed', async () => {
    const fixture = TestBed.createComponent(SignalRangeSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    const state = getState(slider);

    fixture.componentInstance.minimum.set(undefined);
    fixture.componentInstance.maximum.set(undefined);
    await fixture.whenStable();

    expect(slider.min()).toBeUndefined();
    expect(slider.max()).toBeUndefined();
    expect(state.min()).toBe(0);
    expect(state.max()).toBe(100);
    expect(fixture.componentInstance.sliderForm.slider().valid()).toBe(true);
  });
});
