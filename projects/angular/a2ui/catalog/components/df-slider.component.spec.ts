import { beforeAll, describe, expect, it, vi } from 'vitest';
import { type ComponentFixture, getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfSlider } from '@design-factory/angular/slider';
import { DfSliderComponent } from './df-slider.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

function createSliderComponent(props: Record<string, unknown>, componentId = 'sl1') {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfSliderComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', componentId);
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderSliderComponent(props: Record<string, unknown>, componentId = 'sl1') {
  const fixture = createSliderComponent(props, componentId);
  await fixture.whenStable();
  return fixture;
}

describe('DfSliderComponent', () => {
  it('renders a df-slider', async () => {
    const fixture = await renderSliderComponent({ max: boundProperty(100), value: boundProperty(50) });

    expect(fixture.debugElement.query(By.css('df-slider'))).toBeTruthy();
  });

  it('renders a label when label prop is set', async () => {
    const fixture = await renderSliderComponent({
      label: boundProperty('Volume'),
      max: boundProperty(100),
      value: boundProperty(50)
    });

    const label = fixture.debugElement.query(By.css('label'));
    expect(label).toBeTruthy();
    expect(label.nativeElement.textContent.trim()).toBe('Volume');
  });

  it('omits label when label prop is absent', async () => {
    const fixture = await renderSliderComponent({ max: boundProperty(100), value: boundProperty(0) });

    expect(fixture.debugElement.query(By.css('label'))).toBeNull();
  });

  it('passes scalar value directly to df-slider', async () => {
    const fixture = await renderSliderComponent({ max: boundProperty(100), value: boundProperty(42) });

    expect(fixture.componentInstance.value()).toBe(42);
  });

  it('falls back to min when value prop is absent', async () => {
    const fixture = await renderSliderComponent({ min: boundProperty(10), max: boundProperty(100) });

    expect(fixture.componentInstance.value()).toBe(10);
  });

  it('calls onUpdate with the scalar value on valueChange', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderSliderComponent({ max: boundProperty(100), value: boundProperty(0, onUpdate) });

    fixture.debugElement
      .query(By.css('df-slider'))
      .nativeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    fixture.componentInstance.handleValueChange(75);
    expect(onUpdate).toHaveBeenCalledWith(75);
  });

  it('does not disable the slider when isValid is false (keeps it editable)', async () => {
    const fixture = await renderSliderComponent({
      max: boundProperty(100),
      value: boundProperty(0),
      isValid: boundProperty(false)
    });

    const slider: HTMLElement = fixture.debugElement.query(By.css('df-slider')).nativeElement;
    expect(slider.hasAttribute('disabled')).toBe(false);
  });

  it('associates the visible label with the real df-slider handle via aria-labelledby', async () => {
    const fixture = await renderSliderComponent({
      label: boundProperty('Volume'),
      max: boundProperty(100),
      value: boundProperty(50)
    });

    const label: HTMLElement = fixture.debugElement.query(By.css('label')).nativeElement;
    const slider: HTMLElement = fixture.debugElement.query(By.css('df-slider')).nativeElement;

    expect(label.id).toBe(fixture.componentInstance.labelId());
    expect(label.id).toBeTruthy();
    // df-slider's host binding `[attr.id]="id()"` reflects the id we pass, and the headless
    // widget names its single handle with our ariaLabelledBy value. Assert the real rendered
    // contract on the DF component, not just that we wired the input.
    expect(slider.getAttribute('id')).toBe(fixture.componentInstance.sliderId());
    const handle = slider.querySelector('[aria-labelledby]');
    expect(handle).toBeTruthy();
    expect(handle?.getAttribute('aria-labelledby')).toBe(label.id);
  });

  it('wraps the label and the slider in one container that carries the weight', async () => {
    const fixture = await renderSliderComponent({
      label: boundProperty('Volume'),
      max: boundProperty(100),
      value: boundProperty(50),
      weight: boundProperty(2)
    });

    const label: HTMLElement = fixture.debugElement.query(By.css('label')).nativeElement;
    const slider: HTMLElement = fixture.debugElement.query(By.css('df-slider')).nativeElement;
    const wrapper = label.parentElement as HTMLElement;
    expect(wrapper).toBe(slider.parentElement);
    expect(wrapper.style.flex.split(' ')[0]).toBe('2');
    expect(slider.style.flex).toBe('');
  });

  it('keeps two labelled sliders as one weighted flex item each', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const items = [];
    for (const [id, weight] of [
      ['a', 1],
      ['b', 3]
    ] as const) {
      const fixture = TestBed.createComponent(DfSliderComponent);
      fixture.componentRef.setInput('surfaceId', 'surf1');
      fixture.componentRef.setInput('componentId', id);
      fixture.componentRef.setInput('props', {
        label: boundProperty(`Slider ${id}`),
        max: boundProperty(100),
        value: boundProperty(0),
        weight: boundProperty(weight)
      });
      await fixture.whenStable();
      items.push(fixture.nativeElement.querySelector('div') as HTMLElement);
    }
    expect(items.map((el) => el.style.flex.split(' ')[0])).toEqual(['1', '3']);
    expect(items.every((el) => el.querySelector('label') && el.querySelector('df-slider'))).toBe(true);
  });

  it('is continuous without steps: a fractional value is kept and no update fires on render', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderSliderComponent({
      min: boundProperty(0),
      max: boundProperty(1),
      value: boundProperty(0.5, onUpdate)
    });

    expect(fixture.debugElement.query(By.css('[role="slider"]')).nativeElement.getAttribute('aria-valuenow')).toBe(
      '0.5'
    );
    expect(onUpdate).not.toHaveBeenCalled();
  });

  async function renderSlider(value: number, onUpdate = vi.fn(), max = 100) {
    TestBed.resetTestingModule();
    const props = { min: boundProperty(0), max: boundProperty(max), value: boundProperty(value, onUpdate) };
    const valueSignal = props.value.value as ReturnType<typeof signal<number>>;
    const maxSignal = props.max.value as ReturnType<typeof signal<number>>;
    const fixture = await renderSliderComponent(props);
    return { fixture, valueSignal, maxSignal };
  }
  const ariaNow = (fixture: ComponentFixture<DfSliderComponent>) =>
    fixture.debugElement.query(By.css('[role="slider"]')).nativeElement.getAttribute('aria-valuenow');

  it('keeps 33.33 in [0, 100] without writing back on render', async () => {
    const onUpdate = vi.fn();
    const { fixture } = await renderSlider(33.33, onUpdate);

    expect(ariaNow(fixture)).toBe('33.33');
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('does not write back when the server sends a value df-slider would round', async () => {
    const onUpdate = vi.fn();
    const { fixture, valueSignal } = await renderSlider(10, onUpdate);

    valueSignal.set(33.337);
    await fixture.whenStable();

    expect(ariaNow(fixture)).toBe('33.337');
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('still writes back real user moves', async () => {
    const onUpdate = vi.fn();
    const { fixture } = await renderSlider(33.33, onUpdate);
    const slider = fixture.debugElement.query(By.css('df-slider')).injector.get(DfSlider);

    fixture.debugElement
      .query(By.css('df-slider'))
      .nativeElement.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    slider.value.set(50);
    await fixture.whenStable();

    expect(onUpdate).toHaveBeenCalledExactlyOnceWith(50);
  });

  it('does not write back when the incoming value is snapped to the step grid or clamped', async () => {
    const onUpdate = vi.fn();
    const { fixture, valueSignal } = await renderSlider(5, onUpdate);
    const slider = fixture.debugElement.query(By.css('df-slider')).injector.get(DfSlider);

    valueSignal.set(150);
    await fixture.whenStable();
    expect(slider.value()).toBe(100);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('does not write back a value clamped after a bounds update', async () => {
    const onUpdate = vi.fn();
    const { fixture, maxSignal } = await renderSlider(80, onUpdate);
    const slider = fixture.debugElement.query(By.css('df-slider')).injector.get(DfSlider);

    maxSignal.set(50);
    await fixture.whenStable();
    expect(slider.value()).toBe(50);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('does not write back a clamped server update that arrives during user interaction', async () => {
    const onUpdate = vi.fn();
    const { fixture, valueSignal } = await renderSlider(5, onUpdate);
    const slider = fixture.debugElement.query(By.css('df-slider')).injector.get(DfSlider);

    fixture.debugElement
      .query(By.css('df-slider'))
      .nativeElement.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    valueSignal.set(150);
    await fixture.whenStable();

    expect(slider.value()).toBe(100);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('announces the valueText template through aria-valuetext', async () => {
    const fixture = await renderSliderComponent({
      max: boundProperty(100),
      value: boundProperty(65),
      valueText: boundProperty('{value}%')
    });

    const handle: HTMLElement = fixture.nativeElement.querySelector('df-slider [role="slider"]');
    expect(handle.getAttribute('aria-valuetext')).toBe('65%');
  });

  it('adds no aria-valuetext without valueText', async () => {
    const fixture = await renderSliderComponent({ max: boundProperty(100), value: boundProperty(65) });

    const handle: HTMLElement = fixture.nativeElement.querySelector('df-slider [role="slider"]');
    expect(handle.getAttribute('aria-valuetext')).toBeNull();
    expect(handle.getAttribute('aria-valuenow')).toBe('65');
  });

  it('maps disabled and readonly onto df-slider', async () => {
    let fixture = await renderSliderComponent({
      max: boundProperty(100),
      value: boundProperty(5),
      disabled: boundProperty(true)
    });
    expect(fixture.debugElement.query(By.directive(DfSlider)).componentInstance.disabled()).toBe(true);

    TestBed.resetTestingModule();
    fixture = await renderSliderComponent(
      { max: boundProperty(100), value: boundProperty(5), readonly: boundProperty(true) },
      'sl-ro'
    );
    const slider = fixture.debugElement.query(By.directive(DfSlider)).componentInstance;
    expect(slider.readonly()).toBe(true);
    expect(slider.disabled()).toBe(false);
  });
});
