import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfTextFieldComponent } from './df-text-field.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

function createTextField(props: Record<string, unknown>, componentId = 'tf1') {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfTextFieldComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', componentId);
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderTextField(props: Record<string, unknown>, componentId = 'tf1') {
  const fixture = createTextField(props, componentId);
  await fixture.whenStable();
  return fixture;
}

describe('DfTextFieldComponent', () => {
  it('renders a df-form-field with an input[dfInput]', async () => {
    const fixture = await renderTextField({ label: boundProperty('Name'), value: boundProperty('') });

    expect(fixture.debugElement.query(By.css('df-form-field'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('input[dfInput]'))).toBeTruthy();
  });

  it('renders a df-label when label prop is set', async () => {
    const fixture = await renderTextField({ label: boundProperty('Email'), value: boundProperty('') });

    expect(fixture.debugElement.query(By.css('df-label'))).toBeTruthy();
  });

  it('omits df-label when label prop is empty', async () => {
    const fixture = await renderTextField({ value: boundProperty('') });

    expect(fixture.debugElement.query(By.css('df-label'))).toBeNull();
  });

  it('maps obscured variant to password input with a visibility toggle', async () => {
    const fixture = await renderTextField({
      label: boundProperty('Password'),
      value: boundProperty(''),
      variant: boundProperty('obscured')
    });

    const input: HTMLInputElement = fixture.debugElement.query(By.css('input')).nativeElement;
    const toggle: HTMLButtonElement = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(input.type).toBe('password');
    expect(toggle.getAttribute('aria-label')).toBe('Show password');

    toggle.click();
    fixture.detectChanges();

    expect(input.type).toBe('text');
    expect(toggle.getAttribute('aria-label')).toBe('Hide password');
  });

  it('does not render a visibility toggle for non-obscured fields', async () => {
    const fixture = await renderTextField({ label: boundProperty('Name'), value: boundProperty('') });

    expect(fixture.debugElement.query(By.css('button'))).toBeNull();
  });

  it('maps number variant to number input type', async () => {
    const fixture = await renderTextField({
      label: boundProperty('Age'),
      value: boundProperty(''),
      variant: boundProperty('number')
    });

    const input: HTMLInputElement = fixture.debugElement.query(By.css('input')).nativeElement;
    expect(input.type).toBe('number');
  });

  it('calls onUpdate with the new value on input event', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderTextField({
      label: boundProperty('Name'),
      value: boundProperty('', onUpdate)
    });

    const input: HTMLInputElement = fixture.debugElement.query(By.css('input')).nativeElement;
    input.value = 'Alice';
    input.dispatchEvent(new Event('input'));
    expect(onUpdate).toHaveBeenCalledWith('Alice');
  });

  it('adds df-input-invalid class and shows df-error when isValid is false', async () => {
    const fixture = await renderTextField({
      label: boundProperty('Name'),
      value: boundProperty(''),
      isValid: boundProperty(false),
      validationErrors: boundProperty(['Required'])
    });

    const input: HTMLInputElement = fixture.debugElement.query(By.css('input')).nativeElement;
    expect(input.classList).toContain('df-input-invalid');
    expect(fixture.debugElement.query(By.css('df-error'))).toBeTruthy();
  });

  it('shows no mandatory indicator without a required check', async () => {
    const fixture = await renderTextField({ label: boundProperty('Name'), value: boundProperty('') });

    expect(fixture.nativeElement.querySelector('.df-label-mandatory-indicator')).toBeNull();
  });

  it('renders the helpText as a df-hint linked to the input', async () => {
    const fixture = await renderTextField({
      label: boundProperty('Name'),
      value: boundProperty(''),
      helpText: boundProperty('As on your passport')
    });

    const hint: HTMLElement = fixture.nativeElement.querySelector('df-form-field df-hint');
    expect(hint.textContent?.trim()).toBe('As on your passport');
    expect(fixture.nativeElement.querySelector('input').getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('renders no hint without helpText', async () => {
    const fixture = await renderTextField({ label: boundProperty('Name'), value: boundProperty('') });

    expect(fixture.nativeElement.querySelector('df-hint')).toBeNull();
  });
});
