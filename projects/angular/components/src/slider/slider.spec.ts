import { Component, computed, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, max as maxValue, min as minValue } from '@angular/forms/signals';
import type { AngularState } from '@design-factory/angular/internals';
import { DfLabel } from '@design-factory/angular/form-field';
import type { SliderWidget } from '@design-factory/core/components/slider';
import { describe, expect, it, vi } from 'vitest';
import { injectDfSliderConfig, provideDfSliderConfig } from './slider.config';
import { DfSlider } from './slider';

@Component({
  imports: [DfSlider],
  template: `<df-slider [value]="value()" (valueChange)="onValueChange($event)" />`
})
class SliderHost {
  readonly slider = viewChild.required(DfSlider);
  readonly value = signal(50);
  readonly valueChanged = vi.fn();

  onValueChange(value: number): void {
    this.value.set(value);
    this.valueChanged(value);
  }
}

@Component({
  imports: [DfSlider],
  template: `<df-slider [(value)]="value" />`
})
class TwoWaySliderHost {
  readonly slider = viewChild.required(DfSlider);
  readonly value = signal(50);
}

@Component({
  imports: [DfSlider, ReactiveFormsModule],
  template: `<df-slider [formControl]="control" />`
})
class ReactiveSliderHost {
  readonly control = new FormControl(50, { nonNullable: true });
  readonly slider = viewChild.required(DfSlider);
}

@Component({
  imports: [DfSlider, FormsModule],
  template: `<df-slider [(ngModel)]="value" />`
})
class TemplateDrivenSliderHost {
  readonly value = signal(50);
  readonly slider = viewChild.required(DfSlider);
}

@Component({
  imports: [DfSlider, FormField],
  template: `<df-slider [formField]="sliderForm.slider" />`
})
class SignalSliderHost {
  readonly model = signal({ slider: 50 });
  readonly minimum = signal<number | undefined>(10);
  readonly maximum = signal<number | undefined>(90);
  readonly sliderForm = form(this.model, (path) => {
    minValue(path.slider, () => this.minimum());
    maxValue(path.slider, () => this.maximum());
  });
  readonly slider = viewChild.required(DfSlider);
}

@Component({
  imports: [DfSlider, DfLabel],
  template: `
    <df-label [for]="slider">Volume</df-label>
    <df-slider #slider [value]="50" />
  `
})
class LabelledSliderHost {
  readonly slider = viewChild.required(DfSlider);
}

describe('DfSlider', () => {
  it('should identify injectDfSliderConfig when called outside an injection context', () => {
    expect(() => injectDfSliderConfig()).toThrow(
      /NG0203: injectDfSliderConfig\(\) can only be used within an injection context/
    );
  });

  it('should identify injectDfSliderConfig when called within a reactive context', () => {
    const config = computed(() => injectDfSliderConfig());

    expect(() => config()).toThrow(/NG0602: injectDfSliderConfig\(\) cannot be called from within a reactive context/);
  });

  const getHandles = (fixture: { nativeElement: HTMLElement }): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('[role="slider"]'));
  const getState = (component: DfSlider): AngularState<SliderWidget> =>
    (component as unknown as { state: AngularState<SliderWidget> }).state;

  it('focuses the handle', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', 50);
    await fixture.whenStable();

    fixture.componentInstance.focus();
    await fixture.whenStable();

    expect(document.activeElement).toBe(getHandles(fixture)[0]);
  });

  it('removes the handle from the tab order and ignores focus() when disabled', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', 50);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    expect(getHandles(fixture)[0].getAttribute('tabindex')).toBe('-1');

    fixture.componentInstance.focus();
    await fixture.whenStable();

    expect(document.activeElement).not.toBe(getHandles(fixture)[0]);
  });

  it('uses a scalar value model', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', 25);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(25);
    expect(getHandles(fixture)[0].getAttribute('aria-valuenow')).toBe('25');
  });

  it('synchronizes a clamped value back to the model', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('min', 20);
    fixture.componentRef.setInput('max', 100);
    fixture.componentRef.setInput('value', 10);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(20);
    expect(getHandles(fixture)[0].getAttribute('aria-valuenow')).toBe('20');
  });

  it('normalizes a nullish form value to zero', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', null);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(0);
    expect(getHandles(fixture)[0].getAttribute('aria-valuenow')).toBe('0');
  });

  it('uses the configured default aria label', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideDfSliderConfig({
          ariaLabel: () => 'Volume'
        })
      ]
    });

    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', 50);
    await fixture.whenStable();

    expect(getHandles(fixture)[0].getAttribute('aria-label')).toBe('Volume');
  });

  it('exposes an explicit ariaLabelledBy on the handle', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', 50);
    fixture.componentRef.setInput('ariaLabelledBy', 'existingId');
    await fixture.whenStable();

    expect(getHandles(fixture)[0].getAttribute('aria-labelledby')).toBe('existingId');
    expect(fixture.nativeElement.getAttribute('role')).toBeNull();
    expect(fixture.nativeElement.getAttribute('aria-labelledby')).toBeNull();
  });

  it('exposes an associated DfLabel through aria-labelledby on the handle', async () => {
    const fixture = TestBed.createComponent(LabelledSliderHost);
    await fixture.whenStable();

    const labelId = fixture.nativeElement.querySelector('label')!.id;
    const sliderElement = fixture.nativeElement.querySelector('df-slider')!;
    expect(getHandles(fixture)[0].getAttribute('aria-labelledby')).toBe(labelId);
    expect(sliderElement.getAttribute('role')).toBeNull();
  });

  it('writes a widget value back to the scalar model without marking it as touched', async () => {
    const fixture = TestBed.createComponent(DfSlider);
    fixture.componentRef.setInput('value', 50);
    await fixture.whenStable();

    const touch = vi.fn();
    fixture.componentInstance.touch.subscribe(touch);

    getHandles(fixture)[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(51);
    // Only losing focus marks the control as touched.
    expect(touch).not.toHaveBeenCalled();
  });

  it('emits valueChange when the value model changes', async () => {
    const fixture = TestBed.createComponent(SliderHost);
    await fixture.whenStable();

    fixture.componentInstance.slider().value.set(75);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(75);
    expect(fixture.componentInstance.valueChanged).toHaveBeenCalledOnce();
    expect(fixture.componentInstance.valueChanged).toHaveBeenCalledWith(75);
  });

  it('supports two-way binding through value', async () => {
    const fixture = TestBed.createComponent(TwoWaySliderHost);
    await fixture.whenStable();

    fixture.componentInstance.slider().value.set(75);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe(75);

    fixture.componentInstance.value.set(25);
    await fixture.whenStable();
    expect(fixture.componentInstance.slider().value()).toBe(25);
  });

  it('integrates with reactive forms', async () => {
    const fixture = TestBed.createComponent(ReactiveSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    expect(slider.value()).toBe(50);

    fixture.componentInstance.control.setValue(75);
    await fixture.whenStable();
    expect(slider.value()).toBe(75);

    slider.value.set(25);
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(25);

    const handle = getHandles(fixture)[0];
    handle.dispatchEvent(new FocusEvent('blur', { relatedTarget: document.body }));
    await fixture.whenStable();
    expect(fixture.componentInstance.control.touched).toBe(true);

    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(getHandles(fixture)[0].getAttribute('aria-disabled')).toBe('true');
  });

  it('integrates with template-driven forms', async () => {
    const fixture = TestBed.createComponent(TemplateDrivenSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    expect(slider.value()).toBe(50);

    fixture.componentInstance.value.set(75);
    await fixture.whenStable();
    expect(slider.value()).toBe(75);

    slider.value.set(25);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe(25);
  });

  it('integrates with signal forms', async () => {
    const fixture = TestBed.createComponent(SignalSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    expect(slider.min()).toBe(10);
    expect(slider.max()).toBe(90);

    fixture.componentInstance.sliderForm.slider().value.set(75);
    await fixture.whenStable();
    expect(slider.value()).toBe(75);

    slider.value.set(25);
    await fixture.whenStable();
    expect(fixture.componentInstance.sliderForm.slider().value()).toBe(25);

    const handle = getHandles(fixture)[0];
    handle.dispatchEvent(new FocusEvent('blur', { relatedTarget: document.body }));
    await fixture.whenStable();
    expect(fixture.componentInstance.sliderForm.slider().touched()).toBe(true);
  });

  it('uses signal-form bounds, synchronizes clamped values, and restores defaults', async () => {
    const fixture = TestBed.createComponent(SignalSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    const state = getState(slider);
    const field = fixture.componentInstance.sliderForm.slider;

    expect(state.min()).toBe(10);
    expect(state.max()).toBe(90);

    field().value.set(95);
    await fixture.whenStable();
    expect(slider.value()).toBe(90);
    expect(field().value()).toBe(90);
    expect(state.values()).toEqual([90]);
    expect(field().valid()).toBe(true);

    fixture.componentInstance.minimum.set(undefined);
    fixture.componentInstance.maximum.set(undefined);
    await fixture.whenStable();

    expect(slider.min()).toBeUndefined();
    expect(slider.max()).toBeUndefined();
    expect(state.min()).toBe(0);
    expect(state.max()).toBe(100);
  });

  it('synchronizes the model when a signal-form bound tightens', async () => {
    const fixture = TestBed.createComponent(SignalSliderHost);
    await fixture.whenStable();

    const slider = fixture.componentInstance.slider();
    const state = getState(slider);
    const field = fixture.componentInstance.sliderForm.slider;

    field().value.set(20);
    await fixture.whenStable();
    expect(slider.value()).toBe(20);
    expect(field().valid()).toBe(true);

    fixture.componentInstance.minimum.set(40);
    await fixture.whenStable();
    expect(state.min()).toBe(40);
    expect(state.values()).toEqual([40]);
    expect(slider.value()).toBe(40);
    expect(field().value()).toBe(40);
    expect(field().valid()).toBe(true);

    field().value.set(50);
    await fixture.whenStable();
    expect(slider.value()).toBe(50);
    expect(field().valid()).toBe(true);

    fixture.componentInstance.maximum.set(45);
    await fixture.whenStable();
    expect(state.max()).toBe(45);
    expect(state.values()).toEqual([45]);
    expect(slider.value()).toBe(45);
    expect(field().value()).toBe(45);
    expect(field().valid()).toBe(true);
  });
});
