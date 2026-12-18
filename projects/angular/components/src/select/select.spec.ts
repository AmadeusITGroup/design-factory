import { Component, LOCALE_ID, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfAddonStart, DfInput, DfInputGroup } from '@design-factory/angular/input';
import { describe, expect, it, vi } from 'vitest';
import { DfOption, DfOptionGroup } from '@design-factory/angular/internals/option';
import { DfMultiSelect } from './multi-select';
import { DfSelect } from './select';
import { DfSelectFooterTemplate, DfSelectHeaderTemplate } from './select-template';
import { injectDfSelectConfig, provideDfSelectConfig } from './select.config';
import { DfSelectOptionTemplate, DfSelectValueTemplate } from './select-template';
import type { DfSelectEntry } from './select.types';

const cities = [
  { value: 'paris', label: 'Paris' },
  { value: 'berlin', label: 'Berlin', disabled: true },
  { value: 'london', label: 'London' }
];
const trigger = (fixture: { nativeElement: HTMLElement }) =>
  fixture.nativeElement.querySelector<HTMLButtonElement>('[role="combobox"]')!;
const choices = () => [...document.querySelectorAll<HTMLElement>('df-select-window [role="option"]')];

@Component({
  imports: [DfSelect, DfOption, DfOptionGroup, DfSelectOptionTemplate, DfSelectValueTemplate],
  template: `
    <df-select [(value)]="value" aria-label="Status">
      <df-option value="draft">{{ label() }}</df-option>
      <df-option-group label="Published" [disabled]="disabledGroup()">
        @if (showActive()) {
          <df-option value="active" label="Active"
            ><strong>{{ activeLabel() }}</strong></df-option
          >
        }
      </df-option-group>
      <ng-template dfSelectOption let-option>Option: {{ option.label }}</ng-template>
      <ng-template dfSelectValue let-option>Value: {{ option.label }}</ng-template>
    </df-select>
  `
})
class DeclarationHost {
  readonly value = signal<string | null>('draft');
  readonly label = signal(' Draft ');
  readonly activeLabel = signal('Live');
  readonly showActive = signal(true);
  readonly disabledGroup = signal(false);
  readonly select = viewChild.required(DfSelect);
}

@Component({
  imports: [DfSelect, DfFormField, DfLabel, DfHint, DfError, FormField],
  template: `
    <df-form-field size="sm">
      <df-label>City</df-label>
      <df-select
        [options]="cities"
        [formField]="field.city"
        clearable
        aria-describedby="external"
        [aria-label]="ariaLabel()"
        [aria-labelledby]="ariaLabelledBy()"
      />
      <df-hint>Choose one city</df-hint>
      <df-error on="required">A city is required</df-error>
    </df-form-field>
    <span id="external">External description</span>
  `
})
class SignalFormHost {
  readonly ariaLabel = signal<string | undefined>(undefined);
  readonly ariaLabelledBy = signal<string | undefined>(undefined);
  readonly cities = cities;
  readonly model = signal({ city: null as string | null });
  readonly field = form(this.model, (schema) => required(schema.city));
}

@Component({
  imports: [DfSelect, ReactiveFormsModule],
  template: '<df-select [options]="cities" [formControl]="control" aria-label="City" />'
})
class ReactiveFormHost {
  readonly cities = cities;
  readonly control = new FormControl<string | null>('paris', Validators.required);
}

@Component({
  imports: [DfSelect, FormsModule],
  template: '<df-select [options]="cities" [(ngModel)]="value" aria-label="City" />'
})
class NgModelHost {
  readonly cities = cities;
  value: string | null = 'paris';
}

describe('DfSelect', () => {
  async function setup(options: readonly DfSelectEntry<string>[] = cities) {
    const fixture = TestBed.createComponent(DfSelect<string>);
    fixture.componentRef.setInput('options', options);
    fixture.componentRef.setInput('aria-label', 'City');
    await fixture.whenStable();
    return fixture;
  }

  it('displays the placeholder for unmatched values and refreshes labels without echoing value changes', async () => {
    const fixture = await setup([]);
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    fixture.componentRef.setInput('value', 'paris');
    fixture.componentRef.setInput('placeholder', 'Choose a city');
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Choose a city');
    fixture.componentRef.setInput('options', cities);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Paris');
    fixture.componentRef.setInput('options', []);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Choose a city');
    expect(fixture.componentInstance.value()).toBe('paris');
    expect(change).not.toHaveBeenCalled();
  });

  it.each([false, true])('dismisses on Tab without committing, with shift=%s', async (shiftKey) => {
    const fixture = await setup();
    fixture.componentRef.setInput('value', 'paris');
    await fixture.whenStable();
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    const button = trigger(fixture);
    button.focus();
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await fixture.whenStable();
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-activedescendant')).toBe(choices()[2].id);
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('paris');
    expect(change).not.toHaveBeenCalled();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it.each([
    ['ı', 'Isparta'],
    ['İ', 'izmir']
  ])('matches typed %s against %s using the Angular locale', async (key, label) => {
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'tr' }] });
    const fixture = await setup([{ value: 'city', label }]);
    trigger(fixture).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('city');
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
  });

  it.each(['df-select', 'df-multi-select'])(
    'renders popup slots and emits visibility transitions for %s',
    async (selector) => {
      @Component({
        imports: [DfSelect, DfMultiSelect, DfSelectHeaderTemplate, DfSelectFooterTemplate],
        template: `
          @if (multiple) {
            <df-multi-select [options]="cities" aria-label="City" (open)="opened()" (close)="closed()">
              <ng-template dfSelectHeader
                ><strong class="test-header">{{ heading() }}</strong></ng-template
              >
              <ng-template dfSelectFooter><span class="test-footer">Footer</span></ng-template>
            </df-multi-select>
          } @else {
            <df-select [options]="cities" aria-label="City" (open)="opened()" (close)="closed()">
              <ng-template dfSelectHeader
                ><strong class="test-header">{{ heading() }}</strong></ng-template
              >
              <ng-template dfSelectFooter><span class="test-footer">Footer</span></ng-template>
            </df-select>
          }
        `
      })
      class Host {
        readonly multiple = selector === 'df-multi-select';
        readonly cities = cities;
        readonly heading = signal('Header');
        readonly opened = vi.fn();
        readonly closed = vi.fn();
      }
      const fixture = TestBed.createComponent(Host);
      await fixture.whenStable();
      expect(fixture.componentInstance.closed).not.toHaveBeenCalled();
      expect(document.querySelector('.test-header')).toBeNull();
      const button = trigger(fixture);
      button.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.opened).toHaveBeenCalledOnce();
      const popup = document.querySelector('.df-select-popup')!;
      expect(popup.firstElementChild?.textContent).toBe('Header');
      expect(popup.lastElementChild?.textContent).toBe('Footer');
      expect(popup.querySelector('[role="listbox"] .test-header')).toBeNull();
      fixture.componentInstance.heading.set('Updated');
      await fixture.whenStable();
      expect(popup.firstElementChild?.textContent).toBe('Updated');
      expect(fixture.componentInstance.opened).toHaveBeenCalledOnce();
      button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
      await fixture.whenStable();
      expect(fixture.componentInstance.closed).toHaveBeenCalledOnce();
      expect(document.querySelector('.test-header')).toBeNull();
      button.click();
      await fixture.whenStable();
      button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await fixture.whenStable();
      expect(fixture.componentInstance.opened).toHaveBeenCalledTimes(2);
      expect(fixture.componentInstance.closed).toHaveBeenCalledTimes(2);
    }
  );

  it.each([DfSelect, DfMultiSelect])('supports inline and body popup containers for %s', async (component) => {
    const fixture = TestBed.createComponent<DfSelect | DfMultiSelect>(component);
    fixture.componentRef.setInput('options', cities);
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement;
    trigger(fixture).click();
    await fixture.whenStable();
    expect(host.querySelector('df-select-window')?.parentElement).toBe(host);

    fixture.componentRef.setInput('container', 'body');
    await fixture.whenStable();
    expect(host.querySelector('df-select-window')).toBeNull();
    expect(document.body.querySelector(':scope > df-select-window')).not.toBeNull();

    fixture.componentRef.setInput('container', null);
    await fixture.whenStable();
    expect(document.body.querySelector(':scope > df-select-window')).toBeNull();
    expect(host.querySelector('df-select-window')?.parentElement).toBe(host);
    trigger(fixture).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(host.querySelector('df-select-window')).toBeNull();
  });

  it.each([DfSelect, DfMultiSelect])('keeps body popups in the nearest open dialog for %s', async (component) => {
    const fixture = TestBed.createComponent<DfSelect | DfMultiSelect>(component);
    fixture.componentRef.setInput('options', cities);
    fixture.componentRef.setInput('container', 'body');
    const dialog = document.body.appendChild(document.createElement('dialog'));
    dialog.appendChild(fixture.nativeElement);
    try {
      dialog.showModal();
      await fixture.whenStable();
      trigger(fixture).click();
      await fixture.whenStable();
      expect(dialog.querySelector('df-select-window')?.parentElement).toBe(dialog);
      fixture.destroy();
      expect(dialog.querySelector('df-select-window')).toBeNull();
    } finally {
      fixture.destroy();
      dialog.close();
      dialog.remove();
    }
  });

  it('writes one value per selection, not for equivalent reselection or popup visibility', async () => {
    const fixture = await setup();
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[0].click();
    await fixture.whenStable();
    expect(change).toHaveBeenCalledExactlyOnceWith('paris');
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[0].click();
    await fixture.whenStable();
    expect(change).toHaveBeenCalledTimes(1);
    expect(trigger(fixture).textContent).toContain('Paris');
  });

  it('preserves object identity with compareWith when options are recreated', async () => {
    const fixture = TestBed.createComponent(DfSelect<{ id: number }>);
    const value = { id: 1 };
    fixture.componentRef.setInput('compareWith', (a: { id: number }, b: { id: number }) => a.id === b.id);
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('options', [{ value: { id: 1 }, label: 'Updated' }]);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Updated');
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe(value);
  });

  it('omits empty array groups and allows a disabled selected group to remain displayed', async () => {
    const fixture = await setup([
      { label: 'Empty', options: [] },
      { label: 'Cities', options: [cities[0]], disabled: true },
      cities[2]
    ]);
    fixture.componentRef.setInput('value', 'paris');
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Paris');
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()).toHaveLength(2);
    expect(document.querySelectorAll('df-select-window [role="group"]')).toHaveLength(1);
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('paris');
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('true');
    choices()[1].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('london');
  });

  it.each(['', 0, false])('does not treat %j as an empty value', async (value) => {
    const fixture = TestBed.createComponent(DfSelect);
    fixture.componentRef.setInput('options', [{ value, label: 'Selected' }]);
    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Selected');
  });

  it.each([DfSelect, DfMultiSelect])(
    'normalizes primitive labels without converting model values for %s',
    async (component) => {
      const options = ['City', 0, false, 12n, Symbol('Choice'), ''] as const;
      const fixture = TestBed.createComponent<DfSelect | DfMultiSelect>(component);
      fixture.componentRef.setInput('options', options);
      await fixture.whenStable();
      for (const [index, value] of options.entries()) {
        if (trigger(fixture).getAttribute('aria-expanded') !== 'true') {
          trigger(fixture).click();
          await fixture.whenStable();
        }
        expect(choices()[index].getAttribute('aria-label')).toBe(String(value));
        choices()[index].click();
        await fixture.whenStable();
        expect(fixture.componentInstance.value()).toEqual(
          component === DfMultiSelect ? options.slice(0, index + 1) : value
        );
        if (component === DfSelect) {
          expect(trigger(fixture).textContent?.trim()).toBe(String(value));
        } else {
          const tags = fixture.nativeElement.querySelectorAll('.df-tag-label');
          expect(tags[index].textContent.trim()).toBe(String(value));
        }
      }
    }
  );

  it.each([DfSelect, DfMultiSelect])(
    'mixes primitives, descriptors and disabled primitive groups for %s',
    async (component) => {
      const options: readonly DfSelectEntry<string>[] = [
        'Paris',
        { value: 'london', label: 'London' },
        { label: 'Disabled', options: ['Rome'], disabled: true }
      ];
      const fixture = TestBed.createComponent<DfSelect | DfMultiSelect>(component);
      fixture.componentRef.setInput('options', options);
      await fixture.whenStable();
      trigger(fixture).click();
      await fixture.whenStable();
      expect(choices().map((option) => option.getAttribute('aria-label'))).toEqual(['Paris', 'London', 'Rome']);
      expect(choices()[2].getAttribute('aria-disabled')).toBe('true');
      choices()[2].click();
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toEqual(component === DfMultiSelect ? [] : null);
      choices()[1].click();
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toEqual(component === DfMultiSelect ? ['london'] : 'london');
    }
  );

  it('keeps declarations registered while closed and moves live rich content into the popup', async () => {
    const fixture = TestBed.createComponent(DeclarationHost);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Value: Draft');
    fixture.componentInstance.label.set(' Revised   draft ');
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Value: Revised draft');
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()[1].querySelector('strong')?.textContent).toBe('Live');
    fixture.componentInstance.activeLabel.set('Published now');
    await fixture.whenStable();
    expect(choices()[1].querySelector('strong')?.textContent).toBe('Published now');
    choices()[1].click();
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Value: Active');
    expect(fixture.componentInstance.value()).toBe('active');
    fixture.componentInstance.showActive.set(false);
    await fixture.whenStable();
    expect(trigger(fixture).textContent?.trim()).toBe('');
    expect(fixture.componentInstance.value()).toBe('active');
    fixture.componentInstance.showActive.set(true);
    fixture.componentInstance.disabledGroup.set(true);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Value: Active');
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()[1].getAttribute('aria-disabled')).toBe('true');
  });

  it.each(['df-select', 'df-multi-select'])(
    'keeps live declaration content when reordering and removing options in an open %s',
    async (selector) => {
      @Component({
        imports: [DfSelect, DfMultiSelect, DfOption],
        template: `
          @if (multiple) {
            <df-multi-select aria-label="City">
              @for (city of cities(); track city) {
                <df-option [value]="city" [label]="city"
                  ><strong>{{ prefix() }}{{ city }}</strong></df-option
                >
              }
            </df-multi-select>
          } @else {
            <df-select aria-label="City">
              @for (city of cities(); track city) {
                <df-option [value]="city" [label]="city"
                  ><strong>{{ prefix() }}{{ city }}</strong></df-option
                >
              }
            </df-select>
          }
        `
      })
      class Host {
        readonly multiple = selector === 'df-multi-select';
        readonly cities = signal(['Paris', 'London']);
        readonly prefix = signal('');
      }
      const fixture = TestBed.createComponent(Host);
      const labels = () => choices().map((option) => option.querySelector('strong')?.textContent);
      await fixture.whenStable();
      trigger(fixture).click();
      await fixture.whenStable();
      const paris = choices()[0].querySelector('strong');
      fixture.componentInstance.cities.set(['London', 'Paris']);
      await fixture.whenStable();
      expect(labels()).toEqual(['London', 'Paris']);
      expect(choices()[1].querySelector('strong')).toBe(paris);
      fixture.componentInstance.prefix.set('Visit ');
      await fixture.whenStable();
      expect(labels()).toEqual(['Visit London', 'Visit Paris']);
      fixture.componentInstance.cities.set(['Paris']);
      await fixture.whenStable();
      expect(labels()).toEqual(['Visit Paris']);
      trigger(fixture).click();
      await fixture.whenStable();
      trigger(fixture).click();
      await fixture.whenStable();
      expect(labels()).toEqual(['Visit Paris']);
      expect(choices()[0].querySelector('strong')).toBe(paris);
    }
  );

  it('uses only the display templates declared inside each select without input bindings', async () => {
    @Component({
      imports: [DfSelect, DfSelectOptionTemplate, DfSelectValueTemplate],
      template: `
        <df-select [options]="cities" value="paris" aria-label="First city">
          <ng-template dfSelectOption dfSelectValue let-option>First: {{ option.label }}</ng-template>
        </df-select>
        <df-select [options]="cities" value="london" aria-label="Second city">
          <ng-template dfSelectOption dfSelectValue let-option>Second: {{ option.label }}</ng-template>
        </df-select>
      `
    })
    class Host {
      readonly cities = cities;
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const triggers = fixture.nativeElement.querySelectorAll('[role="combobox"]') as NodeListOf<HTMLButtonElement>;
    expect(triggers[0].textContent).toContain('First: Paris');
    expect(triggers[1].textContent).toContain('Second: London');
    for (const [index, prefix] of ['First', 'Second'].entries()) {
      triggers[index].click();
      await fixture.whenStable();
      expect(choices()[0].textContent).toContain(`${prefix}: Paris`);
      choices()[0].click();
      await fixture.whenStable();
      expect(triggers[index].textContent).toContain(`${prefix}: Paris`);
    }
  });

  it('uses shared option templates only for declarations without inline content', async () => {
    @Component({
      imports: [DfSelect, DfOption, DfSelectOptionTemplate],
      template: `
        <df-select aria-label="City">
          <df-option value="paris" label="Paris">
            @if (showContent()) {
              <strong>Inline Paris</strong>
            }
          </df-option>
          <ng-template dfSelectOption let-option>Custom {{ option.label }}</ng-template>
        </df-select>
      `
    })
    class Host {
      readonly showContent = signal(false);
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()[0].textContent).toContain('Custom Paris');
    fixture.componentInstance.showContent.set(true);
    await fixture.whenStable();
    expect(choices()[0].querySelector('strong')?.textContent).toBe('Inline Paris');
    fixture.componentInstance.showContent.set(false);
    await fixture.whenStable();
    expect(choices()[0].textContent).toContain('Custom Paris');
  });

  it('supports placeholder inputs, including empty strings, and scoped clear labels', async () => {
    TestBed.configureTestingModule({
      providers: [provideDfSelectConfig({ ariaClearButtonLabel: 'Reset' })]
    });
    const fixture = await setup();
    fixture.componentRef.setInput('placeholder', 'Choose');
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Choose');
    fixture.componentRef.setInput('placeholder', '');
    await fixture.whenStable();
    expect(trigger(fixture).textContent?.trim()).toBe('');
    fixture.componentRef.setInput('value', 'paris');
    fixture.componentRef.setInput('clearable', true);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('button[aria-label="Reset"]')).not.toBeNull();
    const config = TestBed.runInInjectionContext(() => injectDfSelectConfig());
    config.set({ ariaClearButtonLabel: 'Reset city' });
    await fixture.whenStable();
    const clear = fixture.nativeElement.querySelector('.df-select-clear') as HTMLButtonElement;
    expect(clear.getAttribute('aria-label')).toBe('Reset city');
    fixture.componentRef.setInput('ariaClearButtonLabel', 'Clear city');
    await fixture.whenStable();
    expect(clear.getAttribute('aria-label')).toBe('Clear city');
    config.set({ ariaClearButtonLabel: 'Reset selection' });
    await fixture.whenStable();
    expect(clear.getAttribute('aria-label')).toBe('Clear city');
    fixture.componentRef.setInput('ariaClearButtonLabel', undefined);
    await fixture.whenStable();
    expect(clear.getAttribute('aria-label')).toBe('Reset selection');
    config.set({});
    await fixture.whenStable();
    expect(clear.getAttribute('aria-label')).toBe('Reset');
  });

  it.each([null, undefined, { value: null, label: 'Invalid' }])('rejects nullish option values: %j', async (option) => {
    const fixture = await setup();
    fixture.componentRef.setInput('options', [option]);
    await expect(fixture.whenStable()).rejects.toThrow('must not be null');
  });

  it('rejects duplicate values across primitives and descriptors under compareWith', async () => {
    const fixture = await setup(['Paris', { label: 'Cities', options: [{ value: 'paris', label: 'Other label' }] }]);
    fixture.componentRef.setInput('compareWith', (a: string, b: string) => a.toLowerCase() === b.toLowerCase());
    await expect(fixture.whenStable()).rejects.toThrow('must be unique');
  });

  it('rejects duplicate values under compareWith', async () => {
    const fixture = await setup();
    fixture.componentRef.setInput('options', [cities[0], cities[0]]);
    await expect(fixture.whenStable()).rejects.toThrow('must be unique');
  });

  it('normalizes default-comparison options with a linear number of value reads', async () => {
    let valueReads = 0;
    const options = Array.from({ length: 200 }, (_, value) => ({
      get value() {
        valueReads++;
        return value;
      },
      label: `Option ${value}`
    }));
    const fixture = TestBed.createComponent(DfSelect<number>);
    fixture.componentRef.setInput('options', options);
    fixture.componentRef.setInput('value', 199);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Option 199');
    expect(valueReads).toBeLessThan(options.length * 10);
  });

  it('preserves strict-equality uniqueness for NaN and signed zero', async () => {
    const fixture = TestBed.createComponent(DfSelect<number>);
    fixture.componentRef.setInput('options', [
      { value: NaN, label: 'First' },
      { value: NaN, label: 'Second' }
    ]);
    fixture.componentRef.setInput('value', NaN);
    fixture.componentRef.setInput('placeholder', 'Unmatched');
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Unmatched');
    fixture.componentRef.setInput('options', [
      { value: -0, label: 'First' },
      { value: 0, label: 'Second' }
    ]);
    await expect(fixture.whenStable()).rejects.toThrow('must be unique');
  });

  it('revalidates option uniqueness when compareWith changes', async () => {
    const fixture = TestBed.createComponent(DfSelect<{ id: number }>);
    fixture.componentRef.setInput('options', [
      { value: { id: 1 }, label: 'First' },
      { value: { id: 1 }, label: 'Second' }
    ]);
    await fixture.whenStable();
    fixture.componentRef.setInput('compareWith', (a: { id: number }, b: { id: number }) => a.id === b.id);
    await expect(fixture.whenStable()).rejects.toThrow('must be unique');
  });

  it('rejects an array source combined with declarations even when the array is empty', async () => {
    @Component({
      imports: [DfSelect, DfOption],
      template: '<df-select [options]="[]"><df-option value="paris">Paris</df-option></df-select>'
    })
    class MixedHost {}
    const fixture = TestBed.createComponent(MixedHost);
    await expect(fixture.whenStable()).rejects.toThrow('cannot combine');
  });

  it('rejects bound undefined rather than silently switching sources', async () => {
    const fixture = await setup();
    expect(() => fixture.componentRef.setInput('options', undefined)).toThrow('must be an array');
  });

  it('handles focus leaving synchronously without treating internal moves as touch', async () => {
    const fixture = await setup();
    fixture.componentRef.setInput('value', 'paris');
    fixture.componentRef.setInput('clearable', true);
    await fixture.whenStable();
    const touch = vi.fn();
    fixture.componentInstance.touch.subscribe(touch);
    const button = trigger(fixture);
    const clear = fixture.nativeElement.querySelector('.df-select-clear') as HTMLButtonElement;
    button.focus();
    button.click();
    await fixture.whenStable();
    clear.focus();
    expect(touch).not.toHaveBeenCalled();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    clear.blur();
    expect(touch).toHaveBeenCalledOnce();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('integrates Signal Forms, inherited size, required, descriptions and touched validation', async () => {
    const fixture = TestBed.createComponent(SignalFormHost);
    await fixture.whenStable();
    const button = trigger(fixture);
    expect(button.getAttribute('aria-required')).toBe('true');
    expect(button.getAttribute('aria-invalid')).toBeNull();
    expect(button.getAttribute('aria-describedby')).toContain('external');
    expect(fixture.nativeElement.querySelector('df-select').classList.contains('df-select-sm')).toBe(true);
    expect(fixture.nativeElement.querySelector('df-select').id).toBe('');
    const labelId = fixture.nativeElement.querySelector('df-label label').id;
    expect(button.getAttribute('aria-labelledby')).toBe(labelId);
    button.focus();
    button.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.field.city().touched()).toBe(false);
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().city).toBe('paris');
    expect(fixture.nativeElement.querySelector('.df-select-clear').getAttribute('aria-label')).toBe('Clear selection');
    expect(fixture.componentInstance.field.city().touched()).toBe(false);
    fixture.nativeElement.querySelector('.df-select-clear').focus();
    await fixture.whenStable();
    expect(fixture.componentInstance.field.city().touched()).toBe(false);
    fixture.nativeElement.querySelector('.df-select-clear').click();
    button.blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().city).toBeNull();
    expect(fixture.componentInstance.field.city().touched()).toBe(true);
    expect(button.getAttribute('aria-invalid')).toBe('true');
    expect(button.getAttribute('aria-describedby')?.split(' ').length).toBe(3);
  });

  it('inherits the input group size unless its own size is set', async () => {
    @Component({
      imports: [DfSelect, DfInputGroup, DfAddonStart, DfInput],
      template: `
        <df-input-group size="lg">
          <df-select dfAddonStart [options]="cities" aria-label="City" [size]="size()" />
          <input dfInput aria-label="Name" />
        </df-input-group>
      `
    })
    class Host {
      readonly cities = cities;
      readonly size = signal<'sm' | undefined>(undefined);
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const select = fixture.nativeElement.querySelector('df-select');
    expect(select.classList.contains('df-select-lg')).toBe(true);
    fixture.componentInstance.size.set('sm');
    await fixture.whenStable();
    expect(select.classList.contains('df-select-sm')).toBe(true);
    expect(select.classList.contains('df-select-lg')).toBe(false);
  });

  it('supports Reactive Forms value writes, selection, touched and disabled state', async () => {
    const fixture = TestBed.createComponent(ReactiveFormHost);
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('Paris');
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe('london');
    fixture.componentInstance.control.setValue(null);
    await fixture.whenStable();
    expect(trigger(fixture).textContent?.trim()).toBe('');
    trigger(fixture).focus();
    trigger(fixture).blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.touched).toBe(true);
    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(trigger(fixture).disabled).toBe(true);
  });

  it('supports template-driven forms without a second value accessor', async () => {
    const fixture = TestBed.createComponent(NgModelHost);
    await fixture.whenStable();
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value).toBe('london');
  });

  it.each(['disabled', 'readonly'])('closes the popup when becoming %s without changing the model', async (state) => {
    const fixture = await setup();
    fixture.componentRef.setInput('value', 'paris');
    trigger(fixture).click();
    await fixture.whenStable();
    fixture.componentRef.setInput(state, true);
    await fixture.whenStable();
    expect(document.querySelector('df-select-window')).toBeNull();
    expect(fixture.componentInstance.value()).toBe('paris');
    trigger(fixture).click();
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
    fixture.componentRef.setInput('value', 'london');
    await fixture.whenStable();
    expect(trigger(fixture).textContent).toContain('London');
  });

  it.each(['df-select', 'df-multi-select'])(
    'applies accessible name precedence to %s and its listbox',
    async (selector) => {
      @Component({
        imports: [DfSelect, DfMultiSelect, DfFormField, DfLabel],
        template: `
          <df-form-field>
            <df-label>City</df-label>
            @if (multiple) {
              <df-multi-select [options]="cities" [aria-label]="ariaLabel()" [aria-labelledby]="ariaLabelledby()" />
            } @else {
              <df-select [options]="cities" [aria-label]="ariaLabel()" [aria-labelledby]="ariaLabelledby()" />
            }
          </df-form-field>
          <span id="explicit-label">Explicit reference</span>
        `
      })
      class Host {
        readonly multiple = selector === 'df-multi-select';
        readonly cities = cities;
        readonly ariaLabel = signal<string | undefined>(undefined);
        readonly ariaLabelledby = signal<string | undefined>(undefined);
      }
      const fixture = TestBed.createComponent(Host);
      await fixture.whenStable();
      trigger(fixture).click();
      await fixture.whenStable();
      const elements = [trigger(fixture), document.querySelector('[role="listbox"]')!];
      const labelId = fixture.nativeElement.querySelector('label').id;
      for (const element of elements) {
        expect(element.getAttribute('aria-labelledby')).toBe(labelId);
        expect(element.getAttribute('aria-label')).toBeNull();
      }
      fixture.componentInstance.ariaLabel.set('Explicit');
      await fixture.whenStable();
      for (const element of elements) {
        expect(element.getAttribute('aria-labelledby')).toBeNull();
        expect(element.getAttribute('aria-label')).toBe('Explicit');
      }
      fixture.componentInstance.ariaLabelledby.set('explicit-label');
      await fixture.whenStable();
      for (const element of elements) {
        expect(element.getAttribute('aria-labelledby')).toBe('explicit-label');
        expect(element.getAttribute('aria-label')).toBeNull();
      }
      fixture.componentInstance.ariaLabelledby.set(undefined);
      await fixture.whenStable();
      for (const element of elements) {
        expect(element.getAttribute('aria-labelledby')).toBeNull();
        expect(element.getAttribute('aria-label')).toBe('Explicit');
      }
      fixture.componentInstance.ariaLabel.set(undefined);
      await fixture.whenStable();
      for (const element of elements) {
        expect(element.getAttribute('aria-labelledby')).toBe(labelId);
        expect(element.getAttribute('aria-label')).toBeNull();
      }
    }
  );
});
