import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfChoicePickerComponent } from './df-choice-picker.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  // df-select observes its trigger size; the test DOM has no ResizeObserver.
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    }
  );
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

const OPTIONS = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c' }
];

function createChoicePicker(props: Record<string, unknown>, componentId = 'cp1') {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfChoicePickerComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', componentId);
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderChoicePicker(props: Record<string, unknown>, componentId = 'cp1') {
  const fixture = createChoicePicker(props, componentId);
  await fixture.whenStable();
  return fixture;
}

describe('DfChoicePickerComponent', () => {
  it('renders a df-radio-group with a df-radio per option for the mutuallyExclusive variant', async () => {
    const fixture = await renderChoicePicker({
      options: boundProperty(OPTIONS),
      value: boundProperty(['a']),
      variant: boundProperty('mutuallyExclusive')
    });

    expect(fixture.debugElement.query(By.css('df-radio-group'))).toBeTruthy();
    const radios = fixture.debugElement.queryAll(By.css('df-radio'));
    expect(radios.length).toBe(3);
    // The selected option's native radio input reflects the A2UI value.
    const checked: HTMLInputElement = fixture.debugElement.query(By.css('df-radio input[type="radio"]')).nativeElement;
    expect(checked.checked).toBe(true);
  });

  it('renders a df-checkbox per option for the multipleSelection variant', async () => {
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty(['a', 'c']),
        variant: boundProperty('multipleSelection')
      },
      'cp2'
    );

    expect(fixture.debugElement.query(By.css('df-radio-group'))).toBeFalsy();
    const checkboxes = fixture.debugElement.queryAll(By.css('df-checkbox'));
    expect(checkboxes.length).toBe(3);
    const inputs = fixture.debugElement.queryAll(By.css('df-checkbox input[type="checkbox"]'));
    expect((inputs[0].nativeElement as HTMLInputElement).checked).toBe(true);
    expect((inputs[1].nativeElement as HTMLInputElement).checked).toBe(false);
    expect((inputs[2].nativeElement as HTMLInputElement).checked).toBe(true);
  });

  it('renders chip buttons for the chips displayStyle', async () => {
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty(['b']),
        displayStyle: boundProperty('chips'),
        variant: boundProperty('mutuallyExclusive')
      },
      'cp3'
    );

    expect(fixture.debugElement.query(By.css('df-radio-group'))).toBeFalsy();
    const chips = fixture.debugElement.queryAll(By.css('button.btn'));
    expect(chips.length).toBe(3);
    const selectedChip: HTMLButtonElement = chips[1].nativeElement;
    const unselectedChip: HTMLButtonElement = chips[0].nativeElement;
    expect(selectedChip.classList.contains('btn-outline-primary')).toBe(true);
    expect(unselectedChip.classList.contains('btn-outline-neutral')).toBe(true);
    expect(fixture.debugElement.query(By.css('button.btn-primary'))).toBeFalsy();
    // Chips must expose their selected state to assistive tech via aria-pressed, not colour alone.
    expect(selectedChip.getAttribute('aria-pressed')).toBe('true');
    expect(unselectedChip.getAttribute('aria-pressed')).toBe('false');
  });

  it('calls onUpdate with a single-element array when a radio option is selected', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty(['a'], onUpdate),
        variant: boundProperty('mutuallyExclusive')
      },
      'cp4'
    );

    const inputs = fixture.debugElement.queryAll(By.css('df-radio input[type="radio"]'));
    (inputs[1].nativeElement as HTMLInputElement).click();
    await fixture.whenStable();
    expect(onUpdate).toHaveBeenCalledWith(['b']);
  });

  it('calls onUpdate with the updated array when a checkbox option is toggled on', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty(['a'], onUpdate),
        variant: boundProperty('multipleSelection')
      },
      'cp5'
    );

    const inputs = fixture.debugElement.queryAll(By.css('df-checkbox input[type="checkbox"]'));
    (inputs[1].nativeElement as HTMLInputElement).click();
    await fixture.whenStable();
    expect(onUpdate).toHaveBeenCalledWith(['a', 'b']);
  });

  it('renders the group label as a df-label in a form field', async () => {
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty([]),
        label: boundProperty('Pick one')
      },
      'cp6'
    );

    const label = fixture.debugElement.query(By.css('df-form-field df-label label'));
    expect(label.nativeElement.textContent).toContain('Pick one');
    expect(fixture.debugElement.query(By.css('fieldset'))).toBeFalsy();
  });

  it('names the radiogroup by the visible df-label with a per-instance id', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const ids: string[] = [];
    for (const id of ['cpa', 'cpb']) {
      const fixture = TestBed.createComponent(DfChoicePickerComponent);
      fixture.componentRef.setInput('surfaceId', 'surf1');
      fixture.componentRef.setInput('componentId', id);
      fixture.componentRef.setInput('props', {
        options: boundProperty(OPTIONS),
        value: boundProperty([]),
        label: boundProperty('Pick one')
      });
      await fixture.whenStable();
      const group: HTMLElement = fixture.nativeElement.querySelector('df-radio-group');
      const legend: HTMLElement = fixture.nativeElement.querySelector('df-label label');
      expect(group.getAttribute('role')).toBe('radiogroup');
      expect(group.getAttribute('aria-labelledby')).toBe(legend.id);
      expect(legend.id).toBeTruthy();
      expect(group.hasAttribute('aria-label')).toBe(false);
      ids.push(legend.id);
    }
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('names the radiogroup with the explicit @accessibility label when supplied', async () => {
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty([]),
        label: boundProperty('Pick one'),
        '@accessibility': boundProperty({ label: 'Favourite letter' })
      },
      'cpl'
    );

    const group: HTMLElement = fixture.nativeElement.querySelector('df-radio-group');
    expect(group.getAttribute('aria-label')).toBe('Favourite letter');
    expect(group.hasAttribute('aria-labelledby')).toBe(false);
  });

  it('removes the name when the accessibility label is cleared and there is no visible label', async () => {
    const a11y = signal<{ label?: string }>({ label: 'Favourite letter' });
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty([]),
        '@accessibility': { value: a11y, raw: a11y(), onUpdate: () => {} }
      },
      'cpc'
    );
    const group: HTMLElement = fixture.nativeElement.querySelector('df-radio-group');
    expect(group.getAttribute('aria-label')).toBe('Favourite letter');

    a11y.set({});
    await fixture.whenStable();
    expect(group.hasAttribute('aria-label')).toBe(false);
    expect(group.hasAttribute('aria-labelledby')).toBe(false);
  });

  it('disables every option when the DF-extension group disabled prop is set', async () => {
    const fixture = await renderChoicePicker(
      {
        options: boundProperty(OPTIONS),
        value: boundProperty(['a']),
        variant: boundProperty('mutuallyExclusive'),
        disabled: boundProperty(true)
      },
      'cp7'
    );

    const inputs = fixture.debugElement.queryAll(By.css('df-radio input[type="radio"]'));
    expect(inputs.every((i) => (i.nativeElement as HTMLInputElement).disabled)).toBe(true);
  });

  it('disables only the flagged option via the DF-extension per-option disabled field', async () => {
    const fixture = await renderChoicePicker(
      {
        options: boundProperty([
          { label: 'Option A', value: 'a' },
          { label: 'Option B', value: 'b', disabled: true },
          { label: 'Option C', value: 'c' }
        ]),
        value: boundProperty(['a']),
        variant: boundProperty('multipleSelection')
      },
      'cp8'
    );

    const inputs = fixture.debugElement.queryAll(By.css('df-checkbox input[type="checkbox"]'));
    expect((inputs[0].nativeElement as HTMLInputElement).disabled).toBe(false);
    expect((inputs[1].nativeElement as HTMLInputElement).disabled).toBe(true);
    expect((inputs[2].nativeElement as HTMLInputElement).disabled).toBe(false);
  });

  const MANY_OPTIONS = Array.from({ length: 8 }, (_, i) => ({ label: `Option ${i}`, value: `o${i}` }));

  it('wraps the radio group in a df-form-field', async () => {
    const fixture = await renderChoicePicker({
      options: boundProperty(OPTIONS),
      value: boundProperty([]),
      label: boundProperty('Pick one')
    });

    expect(fixture.debugElement.query(By.css('df-form-field df-radio-group'))).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.df-label-mandatory-indicator')).toBeNull();
  });

  it('wraps multiple selection in a df-checkbox-group named by the df-label', async () => {
    const fixture = await renderChoicePicker({
      options: boundProperty(OPTIONS),
      value: boundProperty([]),
      variant: boundProperty('multipleSelection'),
      label: boundProperty('Pick some')
    });

    const group: HTMLElement = fixture.nativeElement.querySelector('df-form-field df-checkbox-group');
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-labelledby')).toBe(fixture.nativeElement.querySelector('df-label label').id);
    expect(fixture.nativeElement.querySelector('fieldset')).toBeNull();
  });

  it('shows the failed check messages through df-error', async () => {
    const fixture = await renderChoicePicker({
      options: boundProperty(OPTIONS),
      value: boundProperty([]),
      isValid: boundProperty(false),
      validationErrors: boundProperty(['Pick one option.'])
    });

    expect(fixture.nativeElement.querySelector('df-form-field df-error').textContent.trim()).toBe('Pick one option.');
  });

  it('keeps the radio group for 7 options and uses a df-select above 7', async () => {
    let fixture = await renderChoicePicker({
      options: boundProperty(MANY_OPTIONS.slice(0, 7)),
      value: boundProperty([])
    });
    expect(fixture.debugElement.query(By.css('df-radio-group'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-select'))).toBeFalsy();

    TestBed.resetTestingModule();
    fixture = await renderChoicePicker({ options: boundProperty(MANY_OPTIONS), value: boundProperty([]) }, 'cp-many');
    expect(fixture.debugElement.query(By.css('df-radio-group'))).toBeFalsy();
    expect(fixture.nativeElement.querySelector('df-form-field df-select')).toBeTruthy();
  });

  it('uses a df-multi-select above 7 options for multiple selection and writes the values back', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderChoicePicker({
      options: boundProperty(MANY_OPTIONS),
      value: boundProperty(['o1'], onUpdate),
      variant: boundProperty('multipleSelection')
    });

    const select = fixture.debugElement.query(By.css('df-multi-select'));
    expect(select).toBeTruthy();
    select.triggerEventHandler('valueChange', ['o1', 'o2']);
    expect(onUpdate).toHaveBeenCalledWith(['o1', 'o2']);
  });

  it('writes a single selection of the df-select back as a one-element array', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderChoicePicker({
      options: boundProperty(MANY_OPTIONS),
      value: boundProperty([], onUpdate)
    });

    fixture.debugElement.query(By.css('df-select')).triggerEventHandler('valueChange', 'o3');
    expect(onUpdate).toHaveBeenCalledWith(['o3']);
  });

  it('keeps chips outside a form field whatever the number of options', async () => {
    const fixture = await renderChoicePicker({
      options: boundProperty(MANY_OPTIONS),
      value: boundProperty([]),
      displayStyle: boundProperty('chips')
    });

    expect(fixture.debugElement.query(By.css('df-select'))).toBeFalsy();
    expect(fixture.nativeElement.querySelectorAll('[role="group"] button').length).toBe(8);
  });
});
