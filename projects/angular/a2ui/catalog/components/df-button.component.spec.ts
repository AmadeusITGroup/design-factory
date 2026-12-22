import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfButtonComponent } from './df-button.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

function createButton(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfButtonComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'btn1');
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderButton(props: Record<string, unknown>) {
  const fixture = createButton(props);
  await fixture.whenStable();
  return fixture;
}

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

// Renders Button components on a real surface; the binder resolves `action` to an async closure,
// so action tests go through processMessages rather than a hand-made boundProperty.
async function renderSurface(
  surfaceId: string,
  components: Record<string, unknown>[],
  options?: Parameters<typeof provideDfA2UI>[0]
) {
  TestBed.configureTestingModule({ providers: [provideDfA2UI(options)] });
  TestBed.inject(A2uiRendererService).processMessages([
    { version: '1.0', createSurface: { surfaceId, catalogId: CATALOG_ID } },
    { version: '1.0', updateComponents: { surfaceId, components } }
  ] as never);
  const fixture = TestBed.createComponent(SurfaceComponent);
  fixture.componentRef.setInput('surfaceId', surfaceId);
  await fixture.whenStable();
  return fixture;
}

describe('DfButtonComponent', () => {
  it('renders a native button carrying the DfButton directive with the DF class contract', async () => {
    const fixture = await renderButton({ variant: boundProperty('primary') });

    const btn = fixture.debugElement.query(By.css('button[dfButton]'));
    expect(btn).toBeTruthy();
    const el = btn.nativeElement as HTMLButtonElement;
    // Real DfButton host contract: df-btn base class, a native type="button", and the
    // variant/appearance resolved to DF modifier classes (primary -> df-btn-primary, solid).
    expect(el.classList.contains('df-btn')).toBe(true);
    expect(el.classList.contains('df-btn-primary')).toBe(true);
    expect(el.classList.contains('df-btn-solid')).toBe(true);
    expect(el.getAttribute('type')).toBe('button');
    // The first render in the file also pays the one-off compile of DfButton on a cold CI runner,
    // which exceeded the 5000 ms default once; the assertions above are unchanged.
  }, 20000);

  it('maps the borderless variant to the neutral text DF classes in the DOM', async () => {
    const fixture = await renderButton({ variant: boundProperty('borderless') });

    const el = fixture.debugElement.query(By.css('button[dfButton]')).nativeElement as HTMLButtonElement;
    expect(el.classList.contains('df-btn-neutral')).toBe(true);
    expect(el.classList.contains('df-btn-text')).toBe(true);
  });

  it('maps the default variant to neutral/outline', async () => {
    const fixture = await renderButton({ variant: boundProperty('default') });

    expect(fixture.componentInstance.dfVariant()).toBe('neutral');
    expect(fixture.componentInstance.dfAppearance()).toBe('outline');
    const el = fixture.debugElement.query(By.css('button[dfButton]')).nativeElement as HTMLButtonElement;
    expect(el.classList.contains('df-btn-outline')).toBe(true);
    expect(el.classList.contains('df-btn-solid')).toBe(false);
  });

  it('maps the borderless variant to neutral/text', async () => {
    const fixture = await renderButton({ variant: boundProperty('borderless') });

    expect(fixture.componentInstance.dfVariant()).toBe('neutral');
    expect(fixture.componentInstance.dfAppearance()).toBe('text');
  });

  it.each([
    ['primary', 'solid'],
    ['default', 'outline'],
    ['borderless', 'text']
  ])(
    'maps status danger on the %s variant to the DF danger variant, keeping the %s appearance',
    async (variant, appearance) => {
      const fixture = await renderButton({ variant: boundProperty(variant), status: boundProperty('danger') });

      const el = fixture.debugElement.query(By.css('button[dfButton]')).nativeElement as HTMLButtonElement;
      expect(el.classList.contains('df-btn-danger')).toBe(true);
      expect(el.classList.contains(`df-btn-${appearance}`)).toBe(true);
    }
  );

  it('warns in development when a button holds only an Icon and has no accessible label', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const components = (accessibility?: unknown) => [
      {
        component: 'Button',
        id: 'root',
        child: 'icon',
        action: { event: { name: 'go' } },
        ...(accessibility ? { '@accessibility': accessibility } : {})
      },
      { component: 'Icon', id: 'icon', name: 'close' }
    ];

    await renderSurface('icon-only', components());
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('@accessibility.label');

    TestBed.resetTestingModule();
    warn.mockClear();
    await renderSurface('icon-labelled', components({ label: 'Close' }));
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('warns once when an Icon child arrives after the button, and not when it is a Text', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const iconWarnings = () => warn.mock.calls.filter(([message]) => String(message).includes('contains only an Icon'));
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    const service = TestBed.inject(A2uiRendererService);
    service.processMessages([
      { version: '1.0', createSurface: { surfaceId: 'late', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'late',
          components: [{ component: 'Button', id: 'root', child: 'icon', action: { event: { name: 'go' } } }]
        }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'late');
    await fixture.whenStable();
    expect(iconWarnings()).toHaveLength(0);

    const update = (components: Record<string, unknown>[]) =>
      service.processMessages([{ version: '1.0', updateComponents: { surfaceId: 'late', components } }] as never);
    update([{ component: 'Icon', id: 'icon', name: 'close' }]);
    await fixture.whenStable();
    expect(iconWarnings()).toHaveLength(1);

    // Further updates of the same button do not warn again.
    update([{ component: 'Icon', id: 'icon', name: 'check' }]);
    await fixture.whenStable();
    expect(iconWarnings()).toHaveLength(1);
    warn.mockRestore();
  });

  it('dispatches the resolved action on click', async () => {
    const dispatchAction = vi.fn().mockResolvedValue(undefined);
    // DataContext constructor reads surface.dataModel and surface.catalog.invoker, and
    // resolveAction reads the event context. Provide the minimal shape it needs.
    const surface = {
      dispatchAction,
      dataModel: {},
      catalog: { invoker: () => undefined }
    } as unknown;
    const surfaceGroup = { getSurface: () => surface } as unknown;

    const action = { event: { name: 'submit' } };
    const fixture = createButton({ action: boundProperty(action) });
    // Override surfaceGroup so surface() resolves to our stub.
    const rendererService = TestBed.inject(A2uiRendererService);
    vi.spyOn(rendererService, 'surfaceGroup', 'get').mockReturnValue(surfaceGroup as never);
    await fixture.whenStable();

    fixture.debugElement.query(By.css('button')).nativeElement.click();
    // Assert the resolved shape that DataContext.resolveAction produces for web_core 0.16.
    expect(dispatchAction).toHaveBeenCalledWith({ event: { name: 'submit' } }, 'btn1');
  });

  describe('Actions on a real surface', () => {
    async function run(action: unknown) {
      const actionHandler = vi.fn();
      const fixture = await renderSurface(
        's',
        [
          { component: 'Button', id: 'root', child: 'label', action },
          { component: 'Text', id: 'label', text: 'Go' }
        ],
        { actionHandler }
      );
      (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
      await fixture.whenStable();
      return actionHandler;
    }

    it('keeps the agent event name', async () => {
      const actionHandler = await run({ event: { name: 'chg' } });

      expect(actionHandler).toHaveBeenCalledTimes(1);
      expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'chg' });
    });

    it('runs a functionCall action instead of dispatching an event', async () => {
      const open = vi.spyOn(window, 'open').mockReturnValue(null);
      const actionHandler = await run({
        functionCall: { '@call': 'openUrl', args: { url: 'https://example.com/' } }
      });

      expect(open).toHaveBeenCalledWith('https://example.com/', '_blank', 'noopener,noreferrer');
      expect(actionHandler).not.toHaveBeenCalled();
      open.mockRestore();
    });
  });

  it('puts the @accessibility label and the weight on the native button, not on the host', async () => {
    const fixture = await renderSurface('a11y', [
      {
        component: 'Button',
        id: 'root',
        child: 'label',
        action: { event: { name: 'go' } },
        weight: 2,
        '@accessibility': { label: 'Close', description: 'Closes the panel' }
      },
      { component: 'Text', id: 'label', text: 'X' }
    ]);

    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Close');
    expect(button.getAttribute('aria-description')).toBe('Closes the panel');
    expect(button.style.flex).toContain('2');
  });

  it.each([
    ['', true],
    ['filled', false]
  ])('@checks on a required value of "%s" sets disabled to %s', async (value, disabled) => {
    const fixture = await renderSurface('checks', [
      {
        component: 'Button',
        id: 'root',
        child: 'label',
        action: { event: { name: 'go' } },
        '@checks': [{ condition: { '@call': 'required', args: { value } }, message: 'Not allowed' }]
      },
      { component: 'Text', id: 'label', text: 'Go' }
    ]);

    expect((fixture.nativeElement as HTMLElement).querySelector('button')!.disabled).toBe(disabled);
  });
});
