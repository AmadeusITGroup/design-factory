import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

type Lit = HTMLElement & { updateComplete?: Promise<unknown> };

// Lit elements render after the Angular stability: wait for their updateComplete.
async function settle(host: HTMLElement) {
  const el = host.querySelector<Lit>('a2ui-datetimeinput')!;
  await el.updateComplete;
}

// DateTimeInput is rendered by the upstream Lit renderer (no DF override): the DF catalog only themes it.
describe('DateTimeInput (upstream renderer)', () => {
  async function render(root: Record<string, unknown>, dataModel: unknown = {}) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'dt', catalogId: CATALOG_ID } },
      { version: '1.0', updateDataModel: { surfaceId: 'dt', path: '/', value: dataModel } },
      {
        version: '1.0',
        updateComponents: { surfaceId: 'dt', components: [{ id: 'root', component: 'DateTimeInput', ...root }] }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'dt');
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    await settle(host);
    const lit = host.querySelector<Lit>('a2ui-datetimeinput')!;
    const shadow: Node & ParentNode = lit.shadowRoot ?? lit;
    return {
      lit,
      date: shadow.querySelector<HTMLInputElement>('input[type="date"]'),
      time: shadow.querySelector<HTMLInputElement>('input[type="time"]'),
      label: shadow.querySelector('label'),
      shadow,
      model: () => TestBed.inject(A2uiRendererService).surfaceGroup.getSurface('dt')!.dataModel
    };
  }

  it('shows only the date input by default and splits the date from an ISO value', async () => {
    const { date, time } = await render({ value: '2026-07-23T14:30:00' });
    expect(date?.value).toBe('2026-07-23');
    expect(time).toBeNull();
  });

  it('shows only the time input when enableDate is false', async () => {
    const { date, time } = await render({ value: '2026-07-23T14:30:00', enableDate: false, enableTime: true });
    expect(date).toBeNull();
    expect(time?.value).toBe('14:30');
  });

  it('shows both inputs, split from one ISO value, when date and time are enabled', async () => {
    const { date, time } = await render({ value: '2026-07-23T14:30:00', enableDate: true, enableTime: true });
    expect(date?.value).toBe('2026-07-23');
    expect(time?.value).toBe('14:30');
  });

  it('renders the label above the inputs, bound to the first input', async () => {
    const { label, date } = await render({ label: 'Departure', value: '2026-07-23' });
    expect(label?.textContent?.trim()).toBe('Departure');
    expect(label?.getAttribute('for')).toBe(date?.id);
  });

  it('passes min and max to the date input', async () => {
    const { date } = await render({ value: '2026-07-23', min: '2026-07-01', max: '2026-07-31' });
    expect(date?.min).toBe('2026-07-01');
    expect(date?.max).toBe('2026-07-31');
  });

  it('writes the picked date back to the data model', async () => {
    const { date, lit, model } = await render({ value: { '@path': '/when' } }, { when: '2026-07-23' });
    date!.value = '2026-08-01';
    date!.dispatchEvent(new Event('change'));
    await lit.updateComplete;
    expect(model().get('/when')).toBe('2026-08-01');
  });

  it('puts @accessibility label and description on the input', async () => {
    const { date } = await render({
      value: '2026-07-23',
      '@accessibility': { label: 'Custom label', description: 'Custom description' }
    });
    expect(date?.getAttribute('aria-label')).toBe('Custom label');
    expect(date?.getAttribute('aria-description')).toBe('Custom description');
  });

  it('applies weight as flex on the element', async () => {
    const { lit } = await render({ value: '2026-07-23', weight: 2 });
    expect(lit.style.flex).toContain('2');
  });

  it('marks the input invalid and shows the message of a failing @checks rule', async () => {
    const { date, shadow } = await render({
      value: '',
      '@checks': [
        { condition: { '@call': 'required', args: { value: { '@path': '/when' } } }, message: 'Date is required' }
      ]
    });
    expect(date?.getAttribute('aria-invalid')).toBe('true');
    expect(shadow.textContent).toContain('Date is required');
  });
});
