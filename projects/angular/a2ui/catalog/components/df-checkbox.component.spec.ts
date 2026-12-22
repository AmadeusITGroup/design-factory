import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfCheckBoxComponent } from './df-checkbox.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

function createCheckbox(props: Record<string, unknown>, componentId = 'cb1') {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfCheckBoxComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', componentId);
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderCheckbox(props: Record<string, unknown>, componentId = 'cb1') {
  const fixture = createCheckbox(props, componentId);
  await fixture.whenStable();
  return fixture;
}

describe('DfCheckBoxComponent', () => {
  it('delegates to the DF df-checkbox component with the label as content', async () => {
    const fixture = await renderCheckbox({
      label: boundProperty('Accept terms'),
      value: boundProperty(false)
    });

    const dfCheckbox = fixture.debugElement.query(By.css('df-checkbox'));
    expect(dfCheckbox).toBeTruthy();
    expect(dfCheckbox.nativeElement.textContent).toContain('Accept terms');
  });

  it('puts the weight on a wrapper div, not on the inline df-checkbox host', async () => {
    const fixture = await renderCheckbox({
      label: boundProperty('Accept terms'),
      value: boundProperty(false),
      weight: boundProperty(2)
    });

    const dfCheckbox = fixture.debugElement.query(By.css('df-checkbox')).nativeElement as HTMLElement;
    expect(dfCheckbox.style.flex).toBe('');
    expect((dfCheckbox.closest('div') as HTMLElement).style.flex.split(' ')[0]).toBe('2');
  });

  it('reflects the checked state from the value prop on the native input', async () => {
    const fixture = await renderCheckbox({
      label: boundProperty('Accept'),
      value: boundProperty(true)
    });

    const input: HTMLInputElement = fixture.debugElement.query(
      By.css('df-checkbox input[type="checkbox"]')
    ).nativeElement;
    expect(input.checked).toBe(true);
  });

  it('calls onUpdate with the new checked state when df-checkbox emits checkedChange', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderCheckbox({
      label: boundProperty('Accept'),
      value: boundProperty(false, onUpdate)
    });

    const input: HTMLInputElement = fixture.debugElement.query(
      By.css('df-checkbox input[type="checkbox"]')
    ).nativeElement;
    input.click();
    await fixture.whenStable();
    expect(onUpdate).toHaveBeenCalledWith(true);
  });

  it('maps the DF-extension disabled prop onto the native input', async () => {
    const fixture = await renderCheckbox({
      label: boundProperty('Locked'),
      value: boundProperty(true),
      disabled: boundProperty(true)
    });

    const input: HTMLInputElement = fixture.debugElement.query(
      By.css('df-checkbox input[type="checkbox"]')
    ).nativeElement;
    expect(input.disabled).toBe(true);
  });

  it('maps the DF-extension indeterminate prop onto the native input', async () => {
    const fixture = await renderCheckbox({
      label: boundProperty('Select all'),
      value: boundProperty(false),
      indeterminate: boundProperty(true)
    });

    const input: HTMLInputElement = fixture.debugElement.query(
      By.css('df-checkbox input[type="checkbox"]')
    ).nativeElement;
    expect(input.indeterminate).toBe(true);
  });

  it('wraps the checkbox in a df-form-field', async () => {
    const fixture = await renderCheckbox({ label: boundProperty('Accept'), value: boundProperty(false) });

    expect(fixture.debugElement.query(By.css('df-form-field df-checkbox'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-error'))).toBeFalsy();
  });

  it('shows the failed check messages through df-error', async () => {
    const fixture = await renderCheckbox({
      label: boundProperty('Accept'),
      value: boundProperty(false),
      isValid: boundProperty(false),
      validationErrors: boundProperty(['You must accept the terms.'])
    });

    const errors = fixture.debugElement.queryAll(By.css('df-form-field df-error'));
    expect(errors.map((e) => e.nativeElement.textContent.trim())).toEqual(['You must accept the terms.']);
  });
});
