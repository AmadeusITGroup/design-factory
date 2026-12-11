import { Component, LOCALE_ID, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { disabled, form, FormField, minLength, readonly, required } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { describe, expect, it, vi } from 'vitest';
import { DfMultiSelect } from './multi-select';
import { DfOption, DfOptionGroup } from '@design-factory/angular/internals/option';
import { injectDfSelectConfig, provideDfSelectConfig } from './select.config';
import { DfSelectOptionTemplate, DfSelectValueTemplate } from './select-template';
import type { DfSelectEntry } from './select.types';

const cities = [
  { value: 'biot', label: 'Biot' },
  { value: 'nice', label: 'Nice' },
  { value: 'antibes', label: 'Antibes', disabled: true },
  { value: 'cannes', label: 'Cannes' }
];
const trigger = (fixture: { nativeElement: HTMLElement }) =>
  fixture.nativeElement.querySelector<HTMLButtonElement>('[role="combobox"]')!;
const choices = () => [...document.querySelectorAll<HTMLElement>('.df-multi-select-popup [role="option"]')];
const press = (element: HTMLElement, key: string, ctrlKey = false) =>
  element.dispatchEvent(new KeyboardEvent('keydown', { key, ctrlKey, bubbles: true }));

@Component({
  imports: [DfMultiSelect, FormField, DfFormField, DfLabel],
  template: `
    <df-form-field>
      <df-label>Cities</df-label>
      <df-multi-select [options]="cities" [formField]="field" clearable />
    </df-form-field>
  `
})
class SignalFormHost {
  readonly cities = cities;
  readonly value = signal<string[]>([]);
  readonly disabled = signal(false);
  readonly readonly = signal(false);
  readonly field = form(this.value, (schema) => {
    required(schema);
    minLength(schema, 1);
    disabled(schema, { when: this.disabled });
    readonly(schema, { when: this.readonly });
  });
}

describe('DfMultiSelect', () => {
  async function setup(options: readonly DfSelectEntry<string>[] = cities) {
    const fixture = TestBed.createComponent(DfMultiSelect<string>);
    fixture.componentRef.setInput('options', options);
    fixture.componentRef.setInput('aria-label', 'Cities');
    await fixture.whenStable();
    return fixture;
  }

  it('toggles choices without closing, echoing model writes or mutating the input array', async () => {
    const fixture = await setup();
    const initial = ['nice'];
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    fixture.componentRef.setInput('value', initial);
    await fixture.whenStable();
    expect(change).not.toHaveBeenCalled();
    trigger(fixture).click();
    await fixture.whenStable();
    expect(document.querySelector('[role="listbox"]')?.getAttribute('aria-multiselectable')).toBe('true');
    choices()[0].click();
    await fixture.whenStable();
    expect(change).toHaveBeenCalledExactlyOnceWith(['nice', 'biot']);
    expect(initial).toEqual(['nice']);
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('true');
    expect(choices()[0].querySelector('input')?.checked).toBe(true);
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['nice']);
    choices()[2].click();
    await fixture.whenStable();
    expect(change).toHaveBeenCalledTimes(2);
  });

  it('navigates without selecting, toggles with Space/Enter, and closes on Tab without toggling', async () => {
    const fixture = await setup();
    const select = trigger(fixture);
    select.focus();
    press(select, 'ArrowDown');
    await fixture.whenStable();
    press(select, 'End');
    await fixture.whenStable();
    press(select, 'ArrowDown');
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[0].id);
    press(select, 'ArrowUp');
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[3].id);
    press(select, 'Home');
    await fixture.whenStable();
    press(select, 'ArrowDown');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([]);
    press(select, ' ');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['nice']);
    expect(document.activeElement).toBe(select);
    press(select, 'ArrowDown');
    await fixture.whenStable();
    press(select, 'Enter');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['nice', 'cannes']);
    expect(select.getAttribute('aria-expanded')).toBe('true');
    press(select, 'Tab');
    await fixture.whenStable();
    expect(select.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.componentInstance.value()).toEqual(['nice', 'cannes']);
    press(select, 'b');
    await fixture.whenStable();
    expect(select.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.componentInstance.value()).toEqual(['nice', 'cannes']);
    press(select, 'a', true);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['nice', 'cannes', 'biot']);
    press(select, 'a', true);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([]);
  });

  it('preserves the typed prefix when opening from a closed multi-select', async () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(Date.now());
    try {
      const fixture = await setup([
        { value: 'berlin', label: 'Berlin' },
        { value: 'brest', label: 'Brest' },
        { value: 'rome', label: 'Rome' }
      ]);
      const select = trigger(fixture);
      press(select, 'b');
      await fixture.whenStable();
      expect(select.getAttribute('aria-expanded')).toBe('true');
      press(select, 'r');
      await fixture.whenStable();
      expect(select.getAttribute('aria-activedescendant')).toBe(choices()[1].id);
      expect(fixture.componentInstance.value()).toEqual([]);
      now.mockReturnValue(Date.now() + 700);
      press(select, 'r');
      await fixture.whenStable();
      expect(select.getAttribute('aria-activedescendant')).toBe(choices()[2].id);
    } finally {
      now.mockRestore();
    }
  });

  it('matches typed characters in the open popup using the Angular locale', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'tr' }] });
    const fixture = await setup([{ value: 'isparta', label: 'Isparta' }, 'izmir']);
    const select = trigger(fixture);
    press(select, 'ArrowDown');
    await fixture.whenStable();
    press(select, 'İ');
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[1].id);
    expect(fixture.componentInstance.value()).toEqual([]);
  });

  it('selects enabled group children in one update and exposes mixed and checked states', async () => {
    const fixture = await setup([
      { label: 'Riviera', options: cities },
      { label: 'Disabled', options: [{ value: 'grasse', label: 'Grasse', disabled: true }] }
    ]);
    fixture.componentRef.setInput('selectableGroups', true);
    fixture.componentRef.setInput('value', ['antibes', 'unknown']);
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    trigger(fixture).click();
    await fixture.whenStable();
    const group = choices()[0];
    expect(group.getAttribute('aria-checked')).toBe('false');
    expect(choices().at(-1)?.getAttribute('aria-disabled')).toBe('true');
    choices()[1].click();
    await fixture.whenStable();
    expect(group.getAttribute('aria-checked')).toBe('mixed');
    expect(group.querySelector('input')?.indeterminate).toBe(true);
    change.mockClear();
    group.click();
    await fixture.whenStable();
    expect(change).toHaveBeenCalledExactlyOnceWith(['antibes', 'unknown', 'biot', 'nice', 'cannes']);
    expect(group.getAttribute('aria-checked')).toBe('true');
    group.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['antibes', 'unknown']);
    press(trigger(fixture), 'Home');
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-activedescendant')).toBe(group.id);
    press(trigger(fixture), ' ');
    await fixture.whenStable();
    expect(group.getAttribute('aria-checked')).toBe('true');
  });

  it('keeps groups as plain headings by default and updates group navigation when enabled', async () => {
    const fixture = await setup([{ label: 'Riviera', options: cities }]);
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()).toHaveLength(4);
    const heading = document.querySelector<HTMLElement>('.df-select-group-label')!;
    expect(heading.querySelector('input')).toBeNull();
    heading.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([]);
    press(trigger(fixture), 'Home');
    press(trigger(fixture), ' ');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['biot']);
    fixture.componentRef.setInput('selectableGroups', true);
    await fixture.whenStable();
    press(trigger(fixture), 'Home');
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-activedescendant')).toBe(choices()[0].id);
    fixture.componentRef.setInput('selectableGroups', false);
    await fixture.whenStable();
    expect(choices()).toHaveLength(4);
    expect(trigger(fixture).getAttribute('aria-activedescendant')).toBe(choices()[0].id);
    press(trigger(fixture), ' ');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([]);
  });

  it('toggles groups containing primitive choices and option descriptors', async () => {
    const fixture = await setup([
      { label: 'Cities', options: ['Paris', 'Rome', { value: 'berlin', label: 'Berlin', disabled: true }] }
    ]);
    fixture.componentRef.setInput('selectableGroups', true);
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['Paris', 'Rome']);
    expect(choices()[0].getAttribute('aria-checked')).toBe('true');
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([]);
  });

  it('reuses cached custom-comparator matches when deselecting all options', async () => {
    const size = 200;
    const options = Array.from({ length: size }, (_, value) => ({ value: `${value}`, label: `City ${value}` }));
    const compareWith = vi.fn((a: string, b: string) => a === b);
    const fixture = await setup(options);
    fixture.componentRef.setInput('compareWith', compareWith);
    const initial = options.map((option) => option.value);
    fixture.componentRef.setInput('value', initial);
    const select = trigger(fixture);
    select.click();
    await fixture.whenStable();
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    compareWith.mockClear();
    press(select, 'a', true);
    await fixture.whenStable();
    expect(change).toHaveBeenCalledExactlyOnceWith([]);
    expect(initial).toEqual(options.map((option) => option.value));
    expect(compareWith.mock.calls.length).toBeLessThan(size * 10);
  });

  it.each([
    {
      name: 'strict equality',
      compareWith: undefined,
      options: [
        {
          label: 'Group',
          options: [
            { value: -0, label: 'Zero' },
            { value: 2, label: 'Disabled', disabled: true }
          ]
        }
      ],
      value: [NaN, 0, -0, 2, 3],
      expected: [NaN, 2, 3]
    },
    {
      name: 'Object.is',
      compareWith: Object.is,
      options: [
        {
          label: 'Group',
          options: [{ value: -0, label: 'Negative zero' }, NaN, { value: 2, label: 'Disabled', disabled: true }]
        },
        { value: 0, label: 'Positive zero' }
      ],
      value: [0, -0, NaN, NaN, 2, 3, -0],
      expected: [0, 2, 3]
    }
  ])(
    'preserves non-target values when deselecting a group with $name',
    async ({ compareWith, options, value, expected }) => {
      const fixture = TestBed.createComponent(DfMultiSelect<number>);
      fixture.componentRef.setInput('options', options);
      fixture.componentRef.setInput('value', value);
      fixture.componentRef.setInput('selectableGroups', true);
      if (compareWith) {
        fixture.componentRef.setInput('compareWith', compareWith);
      }
      await fixture.whenStable();
      trigger(fixture).click();
      await fixture.whenStable();
      const change = vi.fn();
      fixture.componentInstance.value.subscribe(change);
      choices()[0].click();
      await fixture.whenStable();
      expect(change).toHaveBeenCalledExactlyOnceWith(expected);
      expect(fixture.componentInstance.value()).not.toBe(value);
    }
  );

  it('preserves the active declaration group when another declaration changes', async () => {
    @Component({
      imports: [DfMultiSelect, DfOption, DfOptionGroup],
      template: `
        <df-multi-select aria-label="Cities" selectableGroups>
          <df-option value="biot">{{ label() }}</df-option>
          <df-option-group label="Cities">
            <df-option value="nice">Nice</df-option>
          </df-option-group>
          <df-option-group label="Cities">
            <df-option value="cannes">Cannes</df-option>
          </df-option-group>
        </df-multi-select>
      `
    })
    class Host {
      readonly label = signal('Biot');
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const select = trigger(fixture);
    select.click();
    await fixture.whenStable();
    press(select, 'End');
    press(select, 'ArrowUp');
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[3].id);
    fixture.componentInstance.label.set('Updated Biot');
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[3].id);
    press(select, ' ');
    await fixture.whenStable();
    expect(choices()[4].getAttribute('aria-selected')).toBe('true');
    expect(choices()[0].getAttribute('aria-selected')).toBe('false');
    expect(choices()[2].getAttribute('aria-selected')).toBe('false');
  });

  it('preserves the active array group when its source entry is retained', async () => {
    const group = { label: 'Riviera', options: [cities[1], cities[3]] };
    const fixture = await setup([cities[0], group]);
    fixture.componentRef.setInput('selectableGroups', true);
    const select = trigger(fixture);
    select.click();
    await fixture.whenStable();
    press(select, 'ArrowDown');
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[1].id);
    fixture.componentRef.setInput('options', [{ ...cities[0], label: 'Updated Biot' }, group]);
    await fixture.whenStable();
    expect(select.getAttribute('aria-activedescendant')).toBe(choices()[1].id);
    press(select, ' ');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['nice', 'cannes']);
  });

  it('does not rescan selection membership when navigating an unchanged popup', async () => {
    const options = Array.from({ length: 80 }, (_, value) => ({ value: `${value}`, label: `City ${value}` }));
    const compareWith = vi.fn((a: string, b: string) => a === b);
    const fixture = await setup([{ label: 'Cities', options }]);
    fixture.componentRef.setInput('compareWith', compareWith);
    fixture.componentRef.setInput('selectableGroups', true);
    fixture.componentRef.setInput(
      'value',
      options.slice(0, 40).map((option) => option.value)
    );
    const select = trigger(fixture);
    select.click();
    await fixture.whenStable();
    compareWith.mockClear();
    press(select, 'ArrowDown');
    await fixture.whenStable();
    expect(compareWith.mock.calls.length).toBeLessThan(options.length);
    expect(choices()[0].getAttribute('aria-checked')).toBe('mixed');
    expect(fixture.componentInstance.value()).toHaveLength(40);
  });

  it('refreshes cached option and group selection after model, comparator and option updates', async () => {
    const fixture = await setup([{ label: 'Cities', options: cities }]);
    fixture.componentRef.setInput('selectableGroups', true);
    fixture.componentRef.setInput('value', ['BIOT']);
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()[0].getAttribute('aria-checked')).toBe('false');
    fixture.componentRef.setInput('compareWith', (a: string, b: string) => a.toLowerCase() === b.toLowerCase());
    await fixture.whenStable();
    expect(choices()[1].getAttribute('aria-selected')).toBe('true');
    expect(choices()[0].getAttribute('aria-checked')).toBe('mixed');
    fixture.componentRef.setInput('value', ['BIOT', 'NICE', 'CANNES']);
    await fixture.whenStable();
    expect(choices()[0].getAttribute('aria-checked')).toBe('true');
    fixture.componentRef.setInput('options', [
      { label: 'Cities', options: [...cities, { value: 'grasse', label: 'Grasse' }] }
    ]);
    await fixture.whenStable();
    expect(choices()[0].getAttribute('aria-checked')).toBe('mixed');
    expect(choices().at(-1)?.getAttribute('aria-selected')).toBe('false');
  });

  it('reuses declarations, group disabling and both projected display templates', async () => {
    @Component({
      imports: [DfMultiSelect, DfOption, DfOptionGroup, DfSelectOptionTemplate, DfSelectValueTemplate],
      template: `
        <df-multi-select [value]="['biot']" aria-label="Cities">
          <df-option-group label="Riviera">
            <df-option value="biot" label="Biot" />
            <df-option value="nice" label="Nice"><strong>Inline Nice</strong></df-option>
          </df-option-group>
          <df-option-group label="Unavailable" disabled>
            <df-option value="cannes">Cannes</df-option>
          </df-option-group>
          <ng-template dfSelectOption let-option>Choice: {{ option.label }}</ng-template>
          <ng-template dfSelectValue let-option>Tag: {{ option.label }}</ng-template>
        </df-multi-select>
      `
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-tag-label').textContent).toContain('Tag: Biot');
    trigger(fixture).click();
    await fixture.whenStable();
    expect(choices()[0].textContent).toContain('Choice: Biot');
    expect(choices()[1].querySelector('strong')?.textContent).toBe('Inline Nice');
    expect(choices()[2].getAttribute('aria-disabled')).toBe('true');
  });

  it('matches recreated objects and refreshes tags without rewriting unmatched model values', async () => {
    const fixture = TestBed.createComponent(DfMultiSelect<{ id: number }>);
    const value = [{ id: 2 }, { id: 1 }, { id: 2 }, { id: 3 }];
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('compareWith', (a: { id: number }, b: { id: number }) => a.id === b.id);
    fixture.componentRef.setInput('options', [
      { value: { id: 1 }, label: 'First' },
      { value: { id: 2 }, label: 'Second' }
    ]);
    await fixture.whenStable();
    expect(
      [...(fixture.nativeElement as HTMLElement).querySelectorAll('.df-tag-label')].map((tag) =>
        tag.textContent?.trim()
      )
    ).toEqual(['Second', 'First']);
    fixture.componentRef.setInput('options', [{ value: { id: 1 }, label: 'Updated' }]);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-tag-label').textContent).toContain('Updated');
    expect(fixture.componentInstance.value()).toBe(value);
    expect(change).not.toHaveBeenCalled();
  });

  it('processes large unmatched models with a linear number of value reads', async () => {
    const size = 1000;
    let reads = 0;
    const value = new Proxy(
      Array.from({ length: size }, (_, index) => `${index}`),
      {
        get(target, key, receiver) {
          if (typeof key === 'string' && /^\d+$/.test(key)) {
            reads++;
          }
          return Reflect.get(target, key, receiver);
        }
      }
    );
    const fixture = await setup([]);
    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('df-tag')).toHaveLength(0);
    expect(reads).toBeLessThan(size * 10);
    reads = 0;
    fixture.componentRef.setInput('options', [{ value: `${size - 1}`, label: 'Loaded' }]);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('df-tag').textContent).toContain('Loaded');
    expect(reads).toBeLessThan(size * 10);
    expect(fixture.componentInstance.value()).toBe(value);
  });

  it('deduplicates default-equality matches without matching NaN or discarding falsy values', async () => {
    const fixture = TestBed.createComponent(DfMultiSelect<number | string | boolean>);
    fixture.componentRef.setInput('options', [
      { value: NaN, label: 'Not a match' },
      { value: -0, label: 'Zero' },
      { value: false, label: 'False' },
      { value: '', label: 'Empty' }
    ]);
    const value = [false, NaN, 0, '', -0, false, NaN];
    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();
    const labels = () =>
      [...(fixture.nativeElement as HTMLElement).querySelectorAll('.df-tag-label')].map((tag) =>
        tag.textContent?.trim()
      );
    expect(labels()).toEqual(['False', 'Zero', 'Empty']);
    fixture.componentRef.setInput('compareWith', Object.is);
    await fixture.whenStable();
    expect(labels()).toEqual(['False', 'Not a match', 'Empty', 'Zero']);
    expect(fixture.componentInstance.value()).toBe(value);
  });

  it('keeps the focused tag associated with its value when options are reordered', async () => {
    const fixture = await setup();
    fixture.componentRef.setInput('value', ['biot', 'nice']);
    await fixture.whenStable();
    const tag = fixture.nativeElement.querySelector('df-tag') as HTMLElement;
    tag.focus();
    fixture.componentRef.setInput('options', [...cities].reverse());
    await fixture.whenStable();
    expect(document.activeElement).toBe(tag);
    expect(tag.textContent).toContain('Biot');
    press(tag, 'Delete');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['nice']);
  });

  it('preserves focused tag identity across equivalent object option and model refreshes', async () => {
    const fixture = TestBed.createComponent(DfMultiSelect<{ id: number }>);
    fixture.componentRef.setInput('compareWith', (a: { id: number }, b: { id: number }) => a.id === b.id);
    fixture.componentRef.setInput('options', [
      { value: { id: 1 }, label: 'First' },
      { value: { id: 2 }, label: 'Second' }
    ]);
    fixture.componentRef.setInput('value', [{ id: 1 }, { id: 2 }]);
    await fixture.whenStable();
    const tag = fixture.nativeElement.querySelector('df-tag') as HTMLElement;
    tag.focus();
    fixture.componentRef.setInput('options', [
      { value: { id: 2 }, label: 'Second updated' },
      { value: { id: 1 }, label: 'First updated' }
    ]);
    fixture.componentRef.setInput('value', [{ id: 1 }, { id: 2 }]);
    await fixture.whenStable();
    expect(document.activeElement).toBe(tag);
    expect(tag.textContent).toContain('First updated');
    press(tag, 'Delete');
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([{ id: 2 }]);
  });

  it.each(['keyboard', 'pointer'])(
    'focuses the next, previous or trigger after %s removal and keeps clearing separate',
    async (source) => {
      TestBed.configureTestingModule({ providers: [provideDfSelectConfig({ ariaClearButtonLabel: 'Reset cities' })] });
      const fixture = await setup();
      const touch = vi.fn();
      fixture.componentInstance.touch.subscribe(touch);
      fixture.componentRef.setInput('value', ['biot', 'nice', 'antibes', 'cannes']);
      fixture.componentRef.setInput('clearable', true);
      await fixture.whenStable();
      const tags = () => [...fixture.nativeElement.querySelectorAll('df-tag')] as HTMLElement[];
      const tag = tags()[1];
      tag.focus();
      const remove = (tag: HTMLElement, key: string) =>
        source === 'keyboard' ? press(tag, key) : tag.querySelector<HTMLElement>('.df-tag-close')!.click();
      remove(tag, 'Delete');
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toEqual(['biot', 'antibes', 'cannes']);
      expect(document.activeElement).toBe(tags()[2]);
      remove(tags()[2], 'Backspace');
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toEqual(['biot', 'antibes']);
      expect(document.activeElement).toBe(tags()[0]);
      remove(tags()[0], 'Delete');
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toEqual(['antibes']);
      expect(document.activeElement).toBe(trigger(fixture));
      expect(touch).not.toHaveBeenCalled();
      trigger(fixture).click();
      await fixture.whenStable();
      (fixture.nativeElement.querySelector('button[aria-label="Reset cities"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toEqual([]);
      expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(trigger(fixture));
      trigger(fixture).blur();
      await fixture.whenStable();
      expect(touch).toHaveBeenCalledOnce();
    }
  );

  it.each(['ltr', 'rtl'])('navigates enabled tags with arrows and activates them in %s', async (direction) => {
    const fixture = await setup();
    fixture.nativeElement.dir = direction;
    fixture.nativeElement.style.width = '100px';
    const value = ['biot', 'antibes', 'nice', 'cannes'];
    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();
    const tags = [...fixture.nativeElement.querySelectorAll('df-tag')] as HTMLElement[];
    const previous = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    const next = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    trigger(fixture).focus();
    press(trigger(fixture), previous);
    await fixture.whenStable();
    expect(document.activeElement).toBe(tags[3]);
    expect(tags[3].hasAttribute('inert')).toBe(false);
    for (const index of [2, 0]) {
      press(document.activeElement as HTMLElement, previous);
      await fixture.whenStable();
      expect(document.activeElement).toBe(tags[index]);
    }
    press(tags[0], previous);
    await fixture.whenStable();
    expect(document.activeElement).toBe(trigger(fixture));
    press(trigger(fixture), next);
    await fixture.whenStable();
    expect(document.activeElement).toBe(tags[0]);
    for (const index of [2, 3]) {
      press(document.activeElement as HTMLElement, next);
      await fixture.whenStable();
      expect(document.activeElement).toBe(tags[index]);
    }
    press(tags[3], next);
    await fixture.whenStable();
    expect(document.activeElement).toBe(trigger(fixture));
    expect(fixture.componentInstance.value()).toBe(value);
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
    press(trigger(fixture), previous);
    press(tags[3], 'Tab');
    await fixture.whenStable();
    expect(document.activeElement).toBe(trigger(fixture));
    for (const key of ['ArrowUp', 'ArrowDown', 'Enter', ' ']) {
      press(trigger(fixture), previous);
      await fixture.whenStable();
      press(tags[3], key);
      await fixture.whenStable();
      expect(trigger(fixture).getAttribute('aria-expanded')).toBe('true');
      expect(trigger(fixture).getAttribute('aria-activedescendant')).toBe(choices()[3].id);
      expect(document.activeElement).toBe(trigger(fixture));
      expect(fixture.componentInstance.value()).toBe(value);
      press(trigger(fixture), 'Escape');
      await fixture.whenStable();
    }
  });

  it('opens from a tag body without changing selection and keeps removal separate', async () => {
    const fixture = await setup();
    const value = ['nice', 'antibes'];
    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();
    const tag = fixture.nativeElement.querySelector('.df-multi-select-tag') as HTMLElement;
    tag.focus();
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
    tag.querySelector<HTMLElement>('.df-multi-select-tag-label')!.click();
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(trigger(fixture));
    expect(fixture.componentInstance.value()).toBe(value);
    tag.click();
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('true');
    press(trigger(fixture), 'Escape');
    await fixture.whenStable();
    tag.querySelector<HTMLElement>('.df-tag-close')!.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['antibes']);
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
    const disabledTag = fixture.nativeElement.querySelector('.df-multi-select-tag') as HTMLElement;
    disabledTag.click();
    await fixture.whenStable();
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
  });

  it('discloses all tags without changing the model or opening the popup and supports a custom collapse label', async () => {
    const fixture = await setup();
    fixture.nativeElement.style.width = '100px';
    const value = ['biot', 'nice', 'cannes'];
    const change = vi.fn();
    fixture.componentInstance.value.subscribe(change);
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('clearable', true);
    fixture.componentRef.setInput('seeLessLabel', 'Show fewer');
    await fixture.whenStable();
    const disclosure = fixture.nativeElement.querySelector(
      '.df-multi-select-overflow:not(.df-multi-select-measure)'
    ) as HTMLElement;
    expect(disclosure.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelectorAll('.df-multi-select-tag-hidden').length).toBeGreaterThan(0);
    disclosure.querySelector<HTMLElement>('.df-tag-action')!.click();
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-expanded')).toBe('true');
    expect(disclosure.textContent?.trim()).toBe('Show fewer');
    expect(fixture.nativeElement.querySelectorAll('.df-multi-select-tag-hidden')).toHaveLength(0);
    expect(fixture.nativeElement.querySelectorAll('.df-multi-select-tag[inert]')).toHaveLength(0);
    expect(trigger(fixture).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(disclosure);
    fixture.componentRef.setInput('seeLessLabel', 'Collapse');
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-label')).toBe('Collapse');
    press(disclosure, ' ');
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(disclosure);
    expect(fixture.nativeElement.querySelectorAll('.df-multi-select-tag-hidden').length).toBeGreaterThan(0);
    expect(fixture.componentInstance.value()).toBe(value);
    expect(change).not.toHaveBeenCalled();
  });

  it('batches overflow measurement instead of flushing layout for each hidden tag', async () => {
    const measurements: number[] = [];
    const original = Element.prototype.getBoundingClientRect;
    const spy = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      if (this.classList.contains('df-multi-select-values')) {
        measurements.push(0);
      }
      if (this.classList.contains('df-multi-select-measure') && measurements.length) {
        measurements[measurements.length - 1]++;
      }
      return original.call(this);
    });
    try {
      const fixture = await setup(
        Array.from({ length: 80 }, (_, value) => ({ value: `${value}`, label: `City ${value}` }))
      );
      fixture.nativeElement.style.width = '100px';
      fixture.componentRef.setInput(
        'value',
        Array.from({ length: 80 }, (_, value) => `${value}`)
      );
      await fixture.whenStable();
      expect(Math.max(...measurements)).toBeLessThanOrEqual(2);
      const disclosure = fixture.nativeElement.querySelector(
        '.df-multi-select-overflow:not(.df-multi-select-measure)'
      ) as HTMLElement;
      const hidden = fixture.nativeElement.querySelectorAll('.df-multi-select-tag[inert]').length;
      expect(hidden).toBeGreaterThan(0);
      expect(disclosure.textContent?.trim()).toBe(`+${hidden}`);
    } finally {
      spy.mockRestore();
    }
  });

  it('reacts to scoped disclosure labels with component input precedence and restores config on undefined', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideDfSelectConfig({
          seeLessLabel: 'Fewer',
          overflowLabel: (count) => `+${count}. More choices`
        })
      ]
    });
    const fixture = await setup();
    fixture.nativeElement.style.width = '100px';
    fixture.componentRef.setInput('value', ['biot', 'nice', 'cannes']);
    await fixture.whenStable();
    const disclosure = fixture.nativeElement.querySelector(
      '.df-multi-select-overflow:not(.df-multi-select-measure)'
    ) as HTMLElement;
    const count = disclosure.textContent.trim();
    expect(disclosure.getAttribute('aria-label')).toBe(`${count}. More choices`);
    const config = TestBed.runInInjectionContext(() => injectDfSelectConfig());
    config.set({ seeLessLabel: 'Scoped less', overflowLabel: (count) => `+${count}. Scoped choices` });
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-label')).toBe(`${count}. Scoped choices`);
    fixture.componentRef.setInput('seeLessLabel', 'Input less');
    fixture.componentRef.setInput('overflowLabel', (count: number) => `+${count}. Input choices`);
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-label')).toBe(`${count}. Input choices`);
    press(disclosure, 'Enter');
    await fixture.whenStable();
    expect(disclosure.textContent?.trim()).toBe('Input less');
    config.set({ seeLessLabel: 'Updated less', overflowLabel: (count) => `+${count}. Updated choices` });
    await fixture.whenStable();
    expect(disclosure.textContent?.trim()).toBe('Input less');
    fixture.componentRef.setInput('seeLessLabel', undefined);
    fixture.componentRef.setInput('overflowLabel', undefined);
    await fixture.whenStable();
    expect(disclosure.textContent?.trim()).toBe('Updated less');
    press(disclosure, ' ');
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-label')).toBe(`${count}. Updated choices`);
    config.set({});
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-label')).toBe(`${count}. More choices`);
    press(disclosure, 'Enter');
    await fixture.whenStable();
    expect(disclosure.textContent?.trim()).toBe('Fewer');
  });

  it.each([
    ['fr', 'Biot, Nice et Cannes'],
    ['ja', 'Biot、Nice、Cannes']
  ])('formats the selected-values description using Angular locale %s', async (locale, expected) => {
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: locale }] });
    const fixture = await setup();
    fixture.componentRef.setInput('value', ['biot', 'nice', 'cannes']);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-multi-select-summary').textContent).toBe(expected);
  });

  it('configures selection descriptions reactively and gives component inputs precedence', async () => {
    const selectionLabel = vi.fn((options: readonly { label: string }[]) =>
      options.map((option) => option.label).join(' / ')
    );
    TestBed.configureTestingModule({
      providers: [provideDfSelectConfig({ selectionLabel })]
    });
    const fixture = await setup();
    fixture.componentRef.setInput('value', ['nice', 'unknown', 'biot', 'nice']);
    await fixture.whenStable();
    const summary = fixture.nativeElement.querySelector('.df-multi-select-summary') as HTMLElement;
    expect(summary.textContent).toBe('Nice / Biot');
    expect(selectionLabel).toHaveBeenLastCalledWith([
      expect.objectContaining({ value: 'nice', label: 'Nice' }),
      expect.objectContaining({ value: 'biot', label: 'Biot' })
    ]);
    const config = TestBed.runInInjectionContext(() => injectDfSelectConfig());
    config.set({ selectionLabel: (options) => `${options.length} selected` });
    await fixture.whenStable();
    expect(summary.textContent).toBe('2 selected');
    fixture.componentRef.setInput('selectionLabel', (options: readonly { label: string }[]) =>
      options.map((option) => option.label).join(' + ')
    );
    await fixture.whenStable();
    expect(summary.textContent).toBe('Nice + Biot');
    config.set({ selectionLabel: (options) => `${options.length} choices` });
    fixture.componentRef.setInput('value', ['cannes']);
    await fixture.whenStable();
    expect(summary.textContent).toBe('Cannes');
    fixture.componentRef.setInput('selectionLabel', undefined);
    await fixture.whenStable();
    expect(summary.textContent).toBe('1 choices');
    config.set({});
    await fixture.whenStable();
    expect(summary.textContent).toBe('Cannes');
  });

  it('configures removable tag labels reactively with input precedence and no hints on inert tags', async () => {
    TestBed.configureTestingModule({
      providers: [provideDfSelectConfig({ tagLabel: (label) => `${label}. Remove city` })]
    });
    const fixture = await setup();
    fixture.componentRef.setInput('value', ['nice', 'antibes']);
    await fixture.whenStable();
    const tags = [...fixture.nativeElement.querySelectorAll('df-tag')] as HTMLElement[];
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Remove city');
    expect(tags[1].getAttribute('aria-label')).toBe('Antibes');
    const config = TestBed.runInInjectionContext(() => injectDfSelectConfig());
    config.set({ tagLabel: (label) => `${label}. Delete city` });
    await fixture.whenStable();
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Delete city');
    fixture.componentRef.setInput('tagLabel', (label: string) => `${label}. Remove selection`);
    await fixture.whenStable();
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Remove selection');
    config.set({ tagLabel: (label) => `${label}. Updated hint` });
    await fixture.whenStable();
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Remove selection');
    fixture.componentRef.setInput('tagLabel', undefined);
    await fixture.whenStable();
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Updated hint');
    config.set({});
    await fixture.whenStable();
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Remove city');
    for (const state of ['readonly', 'disabled']) {
      fixture.componentRef.setInput(state, true);
      await fixture.whenStable();
      expect(tags[0].getAttribute('aria-label')).toBe('Nice');
      fixture.componentRef.setInput(state, false);
      await fixture.whenStable();
    }
    expect(tags[0].getAttribute('aria-label')).toBe('Nice. Remove city');
  });

  it('blocks expansion when disabled and resets it after clearing', async () => {
    const fixture = await setup();
    fixture.nativeElement.style.width = '100px';
    fixture.componentRef.setInput('value', ['biot', 'nice', 'cannes']);
    fixture.componentRef.setInput('disabled', true);
    fixture.componentRef.setInput('clearable', true);
    await fixture.whenStable();
    const disclosure = fixture.nativeElement.querySelector(
      '.df-multi-select-overflow:not(.df-multi-select-measure)'
    ) as HTMLElement;
    press(disclosure, 'Enter');
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-expanded')).toBe('false');
    fixture.componentRef.setInput('disabled', false);
    await fixture.whenStable();
    press(disclosure, 'Enter');
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-expanded')).toBe('true');
    expect(disclosure.textContent?.trim()).toBe('See less');
    expect(fixture.componentInstance.value()).toEqual(['biot', 'nice', 'cannes']);
    (fixture.nativeElement.querySelector('.df-select-clear') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.nativeElement.classList.contains('df-multi-select-expanded')).toBe(false);
    fixture.componentRef.setInput('value', ['biot', 'nice', 'cannes']);
    await fixture.whenStable();
    const nextDisclosure = fixture.nativeElement.querySelector(
      '.df-multi-select-overflow:not(.df-multi-select-measure)'
    ) as HTMLElement;
    expect(nextDisclosure.getAttribute('aria-expanded')).toBe('false');
  });

  it('always shows readonly selections without tab stops or disclosure and restores editable tags reactively', async () => {
    const fixture = await setup();
    fixture.nativeElement.style.width = '100px';
    const value = ['biot', 'nice', 'antibes', 'cannes'];
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('readonly', true);
    await fixture.whenStable();
    const tags = [...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.df-multi-select-tag')];
    expect(tags).toHaveLength(4);
    for (const tag of tags) {
      expect(tag.getAttribute('tabindex')).toBe('-1');
      expect(tag.hasAttribute('inert')).toBe(false);
      expect(tag.hasAttribute('aria-hidden')).toBe(false);
      press(tag, 'Delete');
    }
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe(value);
    expect(fixture.nativeElement.classList.contains('df-multi-select-expanded')).toBe(true);
    expect(fixture.nativeElement.querySelector('.df-multi-select-overflow:not(.df-multi-select-measure)')).toBeNull();
    fixture.componentRef.setInput('readonly', false);
    await fixture.whenStable();
    expect(tags[0].getAttribute('tabindex')).toBe('-1');
    expect(
      fixture.nativeElement.querySelector('.df-multi-select-overflow:not(.df-multi-select-measure)')
    ).not.toBeNull();
  });

  it('automatically collapses when the remaining tags fit and restores focus from the disappearing disclosure', async () => {
    const fixture = await setup();
    fixture.nativeElement.style.width = '100px';
    fixture.componentRef.setInput('value', ['biot', 'nice', 'cannes']);
    await fixture.whenStable();
    const disclosure = fixture.nativeElement.querySelector(
      '.df-multi-select-overflow:not(.df-multi-select-measure)'
    ) as HTMLElement;
    press(disclosure, 'Enter');
    await fixture.whenStable();
    expect(disclosure.getAttribute('aria-expanded')).toBe('true');
    disclosure.focus();
    fixture.componentRef.setInput('value', ['nice']);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-multi-select-overflow:not(.df-multi-select-measure)')).toBeNull();
    expect(fixture.nativeElement.classList.contains('df-multi-select-expanded')).toBe(false);
    expect(document.activeElement).toBe(trigger(fixture));
  });

  it('integrates empty-array required validation, touch and disabled/readonly Signal Forms states', async () => {
    const fixture = TestBed.createComponent(SignalFormHost);
    await fixture.whenStable();
    expect(fixture.componentInstance.field().invalid()).toBe(true);
    const select = trigger(fixture);
    select.focus();
    select.click();
    await fixture.whenStable();
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['biot']);
    expect(fixture.componentInstance.field().valid()).toBe(true);
    fixture.componentInstance.readonly.set(true);
    await fixture.whenStable();
    expect(select.getAttribute('aria-expanded')).toBe('false');
    select.click();
    await fixture.whenStable();
    expect(select.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelector('.df-select-clear')).toBeNull();
    fixture.componentInstance.value.set(['nice']);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-tag-label').textContent).toContain('Nice');
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(select.disabled).toBe(true);
    fixture.componentInstance.disabled.set(false);
    fixture.componentInstance.readonly.set(false);
    await fixture.whenStable();
    select.focus();
    select.blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.field().touched()).toBe(true);
  });

  it('supports array value writes, selection, touched and disabled state through Reactive Forms', async () => {
    @Component({
      imports: [DfMultiSelect, ReactiveFormsModule],
      template: '<df-multi-select [options]="cities" [formControl]="control" aria-label="Cities" />'
    })
    class Host {
      readonly cities = cities;
      readonly control = new FormControl<string[]>(['nice'], { nonNullable: true });
    }
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    trigger(fixture).click();
    await fixture.whenStable();
    choices()[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toEqual(['nice', 'biot']);
    fixture.componentInstance.control.setValue([]);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('df-tag')).toBeNull();
    trigger(fixture).focus();
    trigger(fixture).blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.touched).toBe(true);
    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(trigger(fixture).disabled).toBe(true);
  });
});
