import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { MarkdownRenderer } from '@a2ui/angular';
import { ButtonApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DfA2uiCatalog, createDfA2uiCatalog, DF_COMPONENT_OVERRIDES, DF_EXTRA_COMPONENTS } from './df-a2ui-catalog';
import { DF_A2UI_CATALOG_ID } from './catalog-constants';
import { DfDividerComponent } from './components/df-divider.component';
import { DfCardComponent } from './components/df-card.component';
import { DfAccordionComponent } from './components/df-accordion.component';
import { DfAlertComponent } from './components/df-alert.component';
import { DfIconComponent } from './components/df-icon.component';
import { DfToggleComponent } from './components/df-toggle.component';
import { provideDfA2UI } from '../provide-df-a2ui';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

describe('DfA2uiCatalog', () => {
  it('registers the decoration DF component override with its renderer', () => {
    // Assert the override actually wires DfDividerComponent, not just that the key exists:
    // dropping `component: DfDividerComponent` from the override must fail this test.
    expect(DF_COMPONENT_OVERRIDES['divider']?.component).toBe(DfDividerComponent);
    expect(createDfA2uiCatalog().components.get('Divider')?.component).toBe(DfDividerComponent);
  });

  it('registers the Card DF component override with its renderer', () => {
    expect(DF_COMPONENT_OVERRIDES['card']?.component).toBe(DfCardComponent);
    expect(createDfA2uiCatalog().components.get('Card')?.component).toBe(DfCardComponent);
  });

  it('registers the content DF component override with its renderer', () => {
    // Assert the actual renderer, not just presence: removing `component: DfIconComponent`
    // from the override registration must fail this test.
    expect(DF_COMPONENT_OVERRIDES['icon']?.component).toBe(DfIconComponent);
    // The catalog map key is the component's PascalCase name ('Icon'), not the camelCase
    // override key ('icon'); resolve through the built catalog to prove the wiring holds.
    expect(createDfA2uiCatalog().components.get('Icon')?.component).toBe(DfIconComponent);
  });

  it('is a catalog containing the 18 basic components by default', () => {
    const catalog = createDfA2uiCatalog();
    expect(catalog).toBeInstanceOf(DfA2uiCatalog);
    // BasicCatalogBase registers the 18 basic components; the map key is the
    // component's PascalCase name field (e.g. 'Button', 'TextField'), not the
    // camelCase key used in BasicCatalogOptions.components overrides.
    expect(catalog.components.get('Button')).toBeDefined();
    expect(catalog.components.get('Text')).toBeDefined();
    expect(catalog.components.get('Icon')).toBeDefined();
    expect(catalog.components.get('AudioPlayer')).toBeDefined();
  });

  it('registers DF proprietary extension components wired to their real renderers', () => {
    const catalog = createDfA2uiCatalog();
    expect(DF_EXTRA_COMPONENTS.map(({ name }) => name)).toEqual(['Accordion', 'Alert', 'Toggle']);
    // Assert the renderer wiring, not mere presence: these must fail if the
    // `component` field is dropped from a DF_EXTRA_COMPONENTS entry.
    expect(DF_EXTRA_COMPONENTS.find(({ name }) => name === 'Accordion')?.component).toBe(DfAccordionComponent);
    expect(DF_EXTRA_COMPONENTS.find(({ name }) => name === 'Alert')?.component).toBe(DfAlertComponent);
    expect(DF_EXTRA_COMPONENTS.find(({ name }) => name === 'Toggle')?.component).toBe(DfToggleComponent);
    // The catalog map key is the component's PascalCase name field.
    expect(catalog.components.get('Accordion')?.component).toBe(DfAccordionComponent);
    expect(catalog.components.get('Alert')?.component).toBe(DfAlertComponent);
    expect(catalog.components.get('Toggle')?.component).toBe(DfToggleComponent);
  });

  it('registers under the Design Factory catalog id', () => {
    // The renderer resolves createSurface.catalogId by string-equality against the
    // registered catalog's id; it must be the DF id the agent advertises, not the
    // upstream a2ui.org basic default.
    expect(createDfA2uiCatalog().id).toBe(DF_A2UI_CATALOG_ID);
  });

  it('applies consumer overrides passed through options', () => {
    class SentinelText {}
    const fake = { name: 'Text', component: SentinelText } as never;
    const base = createDfA2uiCatalog();
    const overridden = createDfA2uiCatalog({ components: { text: fake } });
    const baseEntry = base.components.get('Text');
    const overriddenEntry = overridden.components.get('Text');
    expect(overriddenEntry).toBeDefined();
    expect(overriddenEntry).not.toBe(baseEntry);
    expect(JSON.stringify(overriddenEntry)).not.toEqual(JSON.stringify(baseEntry));
  });

  it('keeps built in DF extensions when consumers pass extra components', () => {
    const fake = { ...ButtonApi, name: 'DfFake', component: class {} } as never;
    const catalog = createDfA2uiCatalog({ extraComponents: [fake] });

    expect(catalog.components.get('Accordion')).toBeDefined();
    expect(catalog.components.get('Alert')).toBeDefined();
    expect(catalog.components.get('DfFake')).toBeDefined();
  });
});

describe('provideDfA2UI', () => {
  it('provides MarkdownRenderer so upstream Text renders out of the box', () => {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    expect(TestBed.inject(MarkdownRenderer)).toBeTruthy();
  });
});
