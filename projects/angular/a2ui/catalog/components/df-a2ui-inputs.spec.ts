import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed, type ComponentFixture } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { getDebugNode } from '@angular/core';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';
import { DfSlider } from '@design-factory/angular/slider';
import { provideDfA2UI } from '../../provide-df-a2ui';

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

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

type Lit = HTMLElement & { updateComplete?: Promise<unknown> };

// All the elements of the tree, including the ones in shadow roots.
const allElements = (root: ParentNode): Lit[] =>
  Array.from(root.querySelectorAll<Lit>('*')).flatMap((el) => [
    el,
    ...(el.shadowRoot ? allElements(el.shadowRoot) : [])
  ]);

// Lit elements (the List) render after the Angular stability: wait for their updateComplete (children render
// once their parent has updated, so repeat until no new element shows up).
async function settle(root: HTMLElement) {
  const done = new Set<Lit>();
  for (let pending = allElements(root); pending.length; pending = allElements(root).filter((el) => !done.has(el))) {
    for (const el of pending) await el.updateComplete;
    pending.forEach((el) => done.add(el));
  }
}

// The input renderers on a real 1.0 surface: @accessibility and weight land on the DF element,
// and the TextField shows the 1.0 placeholder and @checks results.
describe('DF input renderers on a 1.0 surface', () => {
  async function render(root: Record<string, unknown>, dataModel: unknown = {}) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'inputs', catalogId: CATALOG_ID } },
      { version: '1.0', updateDataModel: { surfaceId: 'inputs', path: '/', value: dataModel } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'inputs',
          components: [{ id: 'root', '@accessibility': { label: 'Custom label' }, weight: 2, ...root }]
        }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'inputs');
    await fixture.whenStable();
    lastFixture = fixture;
    return fixture.nativeElement as HTMLElement;
  }

  let lastFixture: ComponentFixture<SurfaceComponent>;
  const model = () => TestBed.inject(A2uiRendererService).surfaceGroup.getSurface('inputs')!.dataModel;

  it.each([
    ['CheckBox', 'div:has(> df-form-field > df-checkbox)', { component: 'CheckBox', label: 'Accept', value: false }],
    ['Slider', 'div.d-flex.flex-column', { component: 'Slider', value: 1, max: 10 }],
    [
      'ChoicePicker',
      'div:has(> df-form-field)',
      { component: 'ChoicePicker', options: [{ label: 'A', value: 'a' }], value: [] }
    ]
  ])('%s: weight sits on %s', async (_name, selector, root) => {
    const dom = await render(root);
    expect((dom.querySelector(selector) as HTMLElement).style.flex).toContain('2');
  });

  it('ChoicePicker: aria-label sits on the radio group', async () => {
    const dom = await render({
      component: 'ChoicePicker',
      options: [{ label: 'A', value: 'a' }],
      value: []
    });
    expect(dom.querySelector('df-radio-group')!.getAttribute('aria-label')).toBe('Custom label');
  });

  it('ChoicePicker: unselected chips use the neutral outline variant', async () => {
    const dom = await render({
      component: 'ChoicePicker',
      displayStyle: 'chips',
      options: [{ label: 'A', value: 'a' }],
      value: []
    });
    const chip = dom.querySelector<HTMLElement>('[role="group"] .btn');
    expect(chip?.classList.contains('btn-outline-neutral')).toBe(true);
    expect(dom.querySelector('.btn-outline-secondary')).toBeNull();
  });

  it('CheckBox: @accessibility label and description name the native input', async () => {
    const dom = await render({
      component: 'CheckBox',
      label: 'Accept',
      value: false,
      '@accessibility': { label: 'Custom label', description: 'Custom description' }
    });
    const input = dom.querySelector('df-checkbox input') as HTMLInputElement;
    expect(input.getAttribute('aria-label')).toBe('Custom label');
    const describedBy = input.getAttribute('aria-describedby')!;
    expect(dom.querySelector(`[id="${describedBy}"]`)?.textContent?.trim()).toBe('Custom description');
  });

  it('Slider: without steps the slider is continuous and does not dispatch on render', async () => {
    const dom = await render({ component: 'Slider', min: 0, max: 1, value: { '@path': 'v' } }, { v: 0.5 });
    await settle(dom);
    const handle = dom.querySelector('df-slider [role="slider"]') as HTMLElement;
    expect(handle.getAttribute('aria-valuenow')).toBe('0.5');
    expect(model().get('/v')).toBe(0.5);
  });

  it('Slider: without steps an in-range fractional value is not rounded', async () => {
    const dom = await render({ component: 'Slider', min: 0, max: 100, value: { '@path': 'v' } }, { v: 33.3 });
    await settle(dom);
    expect(model().get('/v')).toBe(33.3);
  });

  it('Slider: @accessibility label and description name the handle', async () => {
    const dom = await render({
      component: 'Slider',
      label: 'Visible',
      value: 1,
      max: 10,
      '@accessibility': { label: 'Custom label', description: 'Custom description' }
    });
    const handle = dom.querySelector('df-slider [role="slider"]') as HTMLElement;
    expect(handle.getAttribute('aria-label')).toBe('Custom label');
    expect(handle.getAttribute('aria-labelledby') || null).toBeNull();
    const describedBy = handle.getAttribute('aria-describedby')!;
    expect(dom.querySelector(`[id="${describedBy}"]`)?.textContent?.trim()).toBe('Custom description');
  });

  it('Slider: the visible label names the handle without @accessibility', async () => {
    const dom = await render({ component: 'Slider', label: 'Volume', value: 1, max: 10, '@accessibility': {} });
    const handle = dom.querySelector('df-slider [role="slider"]') as HTMLElement;
    const labelledBy = handle.getAttribute('aria-labelledby')!;
    expect(dom.querySelector(`[id="${labelledBy}"]`)?.textContent?.trim()).toBe('Volume');
  });

  it('Slider: template rows get distinct ids and each handle points at its own label', async () => {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'rows', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateDataModel: {
          surfaceId: 'rows',
          path: '/',
          value: { items: [{ name: 'Bass' }, { name: 'Treble' }] }
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'rows',
          components: [
            { id: 'root', component: 'List', children: { componentId: 'row', path: '/items' } },
            { id: 'row', component: 'Slider', label: { '@path': 'name' }, value: 1, max: 10 }
          ]
        }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'rows');
    await fixture.whenStable();
    await settle(fixture.nativeElement);
    await fixture.whenStable();

    const dom = fixture.nativeElement as HTMLElement;
    const handles = Array.from(dom.querySelectorAll<HTMLElement>('df-slider [role="slider"]'));
    expect(handles.length).toBe(2);
    const names = handles.map((h) => dom.querySelector(`[id="${h.getAttribute('aria-labelledby')}"]`)?.textContent);
    expect(names.map((n) => n?.trim())).toEqual(['Bass', 'Treble']);
    const ids = Array.from(dom.querySelectorAll('df-slider')).map((el) => el.id);
    expect(new Set(ids).size).toBe(2);
  });

  it('TextField longText: renders a textarea that keeps line breaks and writes them back', async () => {
    const dom = await render(
      { component: 'TextField', label: 'Notes', variant: 'longText', value: { '@path': '/notes' } },
      { notes: 'a\nb' }
    );
    expect(dom.querySelector('input')).toBeNull();
    const area = dom.querySelector('textarea[dfTextArea], textarea.df-textarea') as HTMLTextAreaElement;
    expect(area.value).toBe('a\nb');
    expect(area.getAttribute('aria-label')).toBe('Custom label');

    area.value = 'a\nb\nc';
    area.dispatchEvent(new Event('input'));
    await lastFixture.whenStable();
    expect(model().get('/notes')).toBe('a\nb\nc');
  });

  it('TextField longText: a failing @checks rule marks the textarea invalid', async () => {
    const dom = await render({
      component: 'TextField',
      label: 'Notes',
      variant: 'longText',
      value: '',
      '@checks': [{ condition: { '@call': 'required', args: { value: { '@path': '/n' } } }, message: 'Required' }]
    });
    expect(dom.querySelector('textarea')!.classList.contains('df-textarea-invalid')).toBe(true);
  });

  it.each([
    ['TextField', { component: 'TextField', label: 'Name', value: '' }, '.df-label-mandatory-indicator'],
    [
      'TextField longText',
      { component: 'TextField', label: 'Notes', variant: 'longText', value: '' },
      '.df-label-mandatory-indicator'
    ],
    ['CheckBox', { component: 'CheckBox', label: 'Accept', value: false }, '.df-checkbox-mandatory-indicator'],
    [
      'ChoicePicker',
      { component: 'ChoicePicker', label: 'Pick', options: [{ label: 'A', value: 'a' }], value: [] },
      '.df-label-mandatory-indicator'
    ],
    [
      'ChoicePicker (multiple)',
      {
        component: 'ChoicePicker',
        label: 'Pick',
        variant: 'multipleSelection',
        options: [{ label: 'A', value: 'a' }],
        value: []
      },
      '.df-label-mandatory-indicator'
    ]
  ])('%s: a required @checks rule shows the mandatory indicator', async (_name, root, indicator) => {
    const dom = await render(
      {
        ...root,
        '@checks': [{ condition: { '@call': 'required', args: { value: { '@path': '/n' } } }, message: 'R' }]
      },
      { n: 'x' }
    );
    expect(dom.querySelector(indicator)).not.toBeNull();
  });

  it('TextField: placeholder, label and flex on the DF element, aria-label on the input', async () => {
    const dom = await render({ component: 'TextField', label: 'Name', value: '', placeholder: 'Your name' });

    const input = dom.querySelector('input') as HTMLInputElement;
    expect(input.placeholder).toBe('Your name');
    expect(input.getAttribute('aria-label')).toBe('Custom label');
    expect((dom.querySelector('df-form-field') as HTMLElement).style.flex).toContain('2');
  });

  it('TextField: shows the message of a failing @checks rule and marks the input invalid', async () => {
    const dom = await render({
      component: 'TextField',
      label: 'Name',
      value: '',
      '@checks': [
        { condition: { '@call': 'required', args: { value: { '@path': '/name' } } }, message: 'Name is required' }
      ]
    });

    expect(dom.querySelector('df-error')?.textContent).toContain('Name is required');
    expect((dom.querySelector('input') as HTMLInputElement).getAttribute('aria-invalid')).toBe('true');
  });

  // df-form-field adds the id of its visible df-error to the control's aria-describedby. Marking df-error with
  // a2uiValidationErrors would add a second id for the same text: every id must resolve, no described element may
  // contain another, and the valid state has no error id.
  describe('error described once', () => {
    const many = Array.from({ length: 8 }, (_, i) => ({ label: `Option ${i}`, value: `o${i}` }));
    const few = many.slice(0, 3);
    const checks = [{ condition: { '@path': '/ok' }, message: 'This is required' }];

    it.each([
      ['TextField', { component: 'TextField', label: 'Name', value: { '@path': '/v' } }],
      ['CheckBox', { component: 'CheckBox', label: 'Accept', value: { '@path': '/v' } }],
      ['ChoicePicker radio group', { component: 'ChoicePicker', options: few, value: { '@path': '/v' } }],
      [
        'ChoicePicker checkbox group',
        { component: 'ChoicePicker', variant: 'multipleSelection', options: few, value: { '@path': '/v' } }
      ],
      ['ChoicePicker select', { component: 'ChoicePicker', options: many, value: { '@path': '/v' } }],
      [
        'ChoicePicker multi select',
        { component: 'ChoicePicker', variant: 'multipleSelection', options: many, value: { '@path': '/v' } }
      ]
    ])('%s', async (_name, root) => {
      const valid = await render({ ...root, '@checks': checks }, { v: [], ok: true });
      expect(valid.querySelector('df-error')).toBeNull();
      expect(
        valid.querySelector('df-form-field [aria-describedby]')?.getAttribute('aria-describedby') ?? ''
      ).not.toContain('error');
      TestBed.resetTestingModule();
      const invalid = await render({ ...root, '@checks': checks }, { v: [], ok: false });
      const error = invalid.querySelector('df-form-field df-error')!;
      expect(error.textContent).toContain('This is required');
      // No id added by the A2UI error marker (a2uiValidationErrors) next to the one of df-form-field.
      expect(invalid.querySelector('[id$="-error"]')).toBeNull();
      const controls = Array.from(invalid.querySelectorAll('df-form-field [aria-describedby]'));
      expect(controls.length).toBeGreaterThan(0);
      for (const control of controls) {
        const ids = control.getAttribute('aria-describedby')!.split(' ');
        const described = ids.map((id) => invalid.querySelector<HTMLElement>(`[id="${id}"]`));
        expect(described.every(Boolean), ids.join(' ')).toBe(true);
        expect(
          ids.filter((id) => error.contains(invalid.querySelector(`[id="${id}"]`))),
          ids.join(' ')
        ).toHaveLength(1);
        for (const outer of described) {
          for (const inner of described) {
            expect(outer !== inner && outer!.contains(inner), ids.join(' ')).toBe(false);
          }
        }
      }
    });
  });

  it('ChoicePicker: @accessibility description sits on the radio group', async () => {
    const dom = await render({
      component: 'ChoicePicker',
      options: [{ label: 'A', value: 'a' }],
      value: [],
      '@accessibility': { label: 'Custom label', description: 'Custom description' }
    });
    expect(dom.querySelector('df-radio-group')!.getAttribute('aria-description')).toBe('Custom description');
  });

  describe('ChoicePicker filterable', () => {
    const options = [
      { label: 'Apple', value: 'a' },
      { label: 'Banana', value: 'b' },
      { label: 'Avocado', value: 'c' }
    ];
    const type = async (dom: HTMLElement, text: string) => {
      const input = dom.querySelector<HTMLInputElement>('input[aria-label="Filter options"]')!;
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await lastFixture.whenStable();
    };

    it('renders no filter field unless filterable is true', async () => {
      const dom = await render({ component: 'ChoicePicker', options, value: [] });
      expect(dom.querySelector('input[aria-label="Filter options"]')).toBeNull();
    });

    it('filters the radio options by label, case-insensitively', async () => {
      const dom = await render({ component: 'ChoicePicker', filterable: true, options, value: [] });
      expect(dom.querySelectorAll('df-radio').length).toBe(3);
      await type(dom, 'AV');
      expect(Array.from(dom.querySelectorAll('df-radio')).map((e) => e.textContent.trim())).toEqual(['Avocado']);
      await type(dom, '');
      expect(dom.querySelectorAll('df-radio').length).toBe(3);
    });

    it('filters the checkbox and chip options', async () => {
      let dom = await render({
        component: 'ChoicePicker',
        filterable: true,
        variant: 'multipleSelection',
        options,
        value: []
      });
      await type(dom, 'an');
      expect(dom.querySelectorAll('df-checkbox').length).toBe(1);
      TestBed.resetTestingModule();
      dom = await render({ component: 'ChoicePicker', filterable: true, displayStyle: 'chips', options, value: [] });
      await type(dom, 'ap');
      expect(Array.from(dom.querySelectorAll('[role="group"] button')).map((e) => e.textContent.trim())).toEqual([
        'Apple'
      ]);
    });
  });

  it('Slider: clicking the visible label focuses the slider handle', async () => {
    const dom = await render({ component: 'Slider', label: 'Volume', value: 1, max: 10 });
    const slider = getDebugNode(dom.querySelector('df-slider'))!.injector.get(DfSlider);
    const focus = vi.spyOn(slider, 'focus');
    dom.querySelector<HTMLElement>('label')!.click();
    expect(focus).toHaveBeenCalled();
  });

  it('Slider: min, max and steps reach df-slider (the unit is (max - min) / steps)', async () => {
    const dom = await render({ component: 'Slider', min: 10, max: 50, steps: 4, value: 20 });
    const slider = getDebugNode(dom.querySelector('df-slider'))!.injector.get(DfSlider);
    expect([slider.min(), slider.max(), slider.stepSize()]).toEqual([10, 50, 10]);
  });

  it('TextField: @accessibility description sits on the input as aria-description', async () => {
    const dom = await render({
      component: 'TextField',
      label: 'Name',
      value: '',
      '@accessibility': { description: 'Custom description' }
    });
    expect(dom.querySelector('input')!.getAttribute('aria-description')).toBe('Custom description');
  });

  describe('two-way data binding', () => {
    it('TextField: reads its value from the data model and writes typed input back', async () => {
      const dom = await render(
        { component: 'TextField', label: 'Name', value: { '@path': '/name' } },
        { name: 'Jane' }
      );
      const input = dom.querySelector('input') as HTMLInputElement;
      expect(input.value).toBe('Jane');

      input.value = 'John';
      input.dispatchEvent(new Event('input'));
      await lastFixture.whenStable();

      expect(model().get('/name')).toBe('John');
    });

    it('CheckBox: reads its value from the data model and writes the toggled state back', async () => {
      const dom = await render(
        { component: 'CheckBox', label: 'Accept', value: { '@path': '/accepted' } },
        { accepted: false }
      );
      const input = dom.querySelector('df-checkbox input') as HTMLInputElement;
      expect(input.checked).toBe(false);

      input.click();
      await lastFixture.whenStable();
      expect(model().get('/accepted')).toBe(true);
      expect(input.checked).toBe(true);

      model().set('/accepted', false);
      await lastFixture.whenStable();
      expect(input.checked).toBe(false);
    });

    const sliderOf = (dom: HTMLElement) => getDebugNode(dom.querySelector('df-slider'))!.injector.get(DfSlider);
    const press = (dom: HTMLElement, key: string) =>
      dom
        .querySelector('df-slider [role="slider"]')!
        .dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

    it('Slider: reads its value from the data model and writes a pointer move back', async () => {
      const dom = await render({ component: 'Slider', max: 10, value: { '@path': '/volume' } }, { volume: 3 });
      const slider = sliderOf(dom);
      expect(slider.value()).toBe(3);

      dom.querySelector('df-slider')!.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      slider.value.set(7);
      document.dispatchEvent(new PointerEvent('pointerup'));
      await lastFixture.whenStable();

      expect(model().get('/volume')).toBe(7);
    });

    // df-slider attaches its own key and pointer handlers only in a browser build (esm-env BROWSER), which this
    // unit-test environment is not: a spec fires the user's event, then moves the value as df-slider would.
    it('Slider: Home, End and the arrows write back, also to a fractional endpoint', async () => {
      const dom = await render({ component: 'Slider', min: 0, max: 1.0001, value: { '@path': '/v' } }, { v: 1 });
      await settle(dom);
      const slider = sliderOf(dom);
      for (const [key, value] of [
        ['End', 1.0001],
        ['Home', 0],
        ['ArrowRight', 0.001]
      ] as const) {
        press(dom, key);
        slider.value.set(value);
        await lastFixture.whenStable();
        expect(model().get('/v')).toBe(value);
      }
    });

    it.each([5, 15])('Slider: %s snapped to the step grid of steps 10 is not written back', async (v) => {
      const dom = await render({ component: 'Slider', min: 0, max: 100, steps: 10, value: { '@path': '/v' } }, { v });
      await settle(dom);
      expect(sliderOf(dom).value()).not.toBe(v);
      expect(model().get('/v')).toBe(v);
    });

    it('Slider: a value clamped into the range is not written back', async () => {
      const dom = await render({ component: 'Slider', min: 0, max: 10, value: { '@path': '/v' } }, { v: 50 });
      await settle(dom);
      expect(model().get('/v')).toBe(50);
    });

    it('ChoicePicker: single selection writes a one-element array back', async () => {
      const dom = await render(
        {
          component: 'ChoicePicker',
          variant: 'mutuallyExclusive',
          options: [
            { label: 'A', value: 'a' },
            { label: 'B', value: 'b' }
          ],
          value: { '@path': '/choice' }
        },
        { choice: ['a'] }
      );
      const radios = Array.from(dom.querySelectorAll<HTMLInputElement>('df-radio input'));
      expect(radios.map((radio) => radio.checked)).toEqual([true, false]);

      radios[1].click();
      await lastFixture.whenStable();

      expect(model().get('/choice')).toEqual(['b']);
    });

    it('ChoicePicker: multiple selection adds and removes values', async () => {
      const dom = await render(
        {
          component: 'ChoicePicker',
          variant: 'multipleSelection',
          options: [
            { label: 'A', value: 'a' },
            { label: 'B', value: 'b' }
          ],
          value: { '@path': '/choice' }
        },
        { choice: ['a'] }
      );
      const boxes = Array.from(dom.querySelectorAll<HTMLInputElement>('df-checkbox input'));

      boxes[1].click();
      await lastFixture.whenStable();
      expect(model().get('/choice')).toEqual(['a', 'b']);

      boxes[0].click();
      await lastFixture.whenStable();
      expect(model().get('/choice')).toEqual(['b']);
    });

    it('ChoicePicker: chips toggle values and report their state with aria-pressed', async () => {
      const dom = await render(
        {
          component: 'ChoicePicker',
          variant: 'multipleSelection',
          displayStyle: 'chips',
          options: [
            { label: 'A', value: 'a' },
            { label: 'B', value: 'b' }
          ],
          value: { '@path': '/choice' }
        },
        { choice: ['a'] }
      );
      const chips = Array.from(dom.querySelectorAll<HTMLButtonElement>('[role="group"] button'));
      expect(chips.map((chip) => chip.getAttribute('aria-pressed'))).toEqual(['true', 'false']);

      chips[1].click();
      await lastFixture.whenStable();
      expect(model().get('/choice')).toEqual(['a', 'b']);
      expect(chips[1].getAttribute('aria-pressed')).toBe('true');
    });
  });
});
