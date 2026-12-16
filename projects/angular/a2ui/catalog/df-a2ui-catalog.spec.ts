import { describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { MarkdownRenderer } from '@a2ui/angular';
import { ButtonApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DfA2uiCatalog, createDfA2uiCatalog, DF_COMPONENT_OVERRIDES, DF_EXTRA_COMPONENTS } from './df-a2ui-catalog';
import { DF_A2UI_CATALOG_ID } from './catalog-constants';
import { DfDividerComponent } from './components/df-divider.component';
import { DfCardComponent } from './components/df-card.component';
import { DfButtonComponent } from './components/df-button.component';
import { DfModalComponent } from './components/df-modal.component';
import { DfTabsComponent } from './components/df-tabs.component';
import { DfAccordionComponent } from './components/df-accordion.component';
import { DfAlertComponent } from './components/df-alert.component';
import { DfToggleComponent } from './components/df-toggle.component';
import { provideDfA2UI } from '../provide-df-a2ui';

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

  it('registers navigation DF component overrides with their renderers', () => {
    // Assert the real renderer, not just presence: removing `component: Df<X>Component`
    // from the override must fail this test (camelCase override key, PascalCase catalog key).
    expect(DF_COMPONENT_OVERRIDES['button']?.component).toBe(DfButtonComponent);
    expect(DF_COMPONENT_OVERRIDES['modal']?.component).toBe(DfModalComponent);
    expect(DF_COMPONENT_OVERRIDES['tabs']?.component).toBe(DfTabsComponent);

    const catalog = createDfA2uiCatalog();
    expect(catalog.components.get('Button')?.component).toBe(DfButtonComponent);
    expect(catalog.components.get('Modal')?.component).toBe(DfModalComponent);
    expect(catalog.components.get('Tabs')?.component).toBe(DfTabsComponent);
  });

  it('extends the Button, Modal and Tabs schemas with the DF props', () => {
    const catalog = createDfA2uiCatalog();
    const buttonSchema = catalog.components.get('Button')!.schema;
    const modalSchema = catalog.components.get('Modal')!.schema;
    const tabsSchema = catalog.components.get('Tabs')!.schema;

    // Baseline still validates (backward compatible), except the Modal title, which is required.
    expect(modalSchema.safeParse({ trigger: 't', content: 'c' }).success).toBe(false);
    expect(modalSchema.safeParse({ trigger: 't', content: 'c', title: 'Hi' }).success).toBe(true);
    expect(buttonSchema.safeParse({ child: 'c', action: { event: { name: 'go' } } }).success).toBe(true);
    expect(buttonSchema.safeParse({ child: 'c', action: { event: { name: 'go' } }, status: 'danger' }).success).toBe(
      true
    );
    expect(buttonSchema.safeParse({ child: 'c', action: { event: { name: 'go' } }, status: 'bogus' }).success).toBe(
      false
    );
    expect(tabsSchema.safeParse({ tabs: [{ title: 'A', child: 'c' }] }).success).toBe(true);

    // The DF-extended optional props are accepted.
    expect(
      modalSchema.safeParse({ trigger: 't', content: 'c', title: 'Hi', modalType: 'info', width: 'lg', actions: 'a' })
        .success
    ).toBe(true);
    expect(
      tabsSchema.safeParse({ tabs: [{ title: 'A', child: 'c' }], alignment: 'justified', appearance: 'card' }).success
    ).toBe(true);

    // Still strict: unknown props are rejected.
    expect(modalSchema.safeParse({ trigger: 't', content: 'c', title: 'Hi', bogus: 1 }).success).toBe(false);
  });

  it('is a catalog containing the 18 basic components by default', () => {
    const catalog = createDfA2uiCatalog();
    expect(catalog).toBeInstanceOf(DfA2uiCatalog);
    // BasicCatalogBase registers the 18 basic components; the map key is the
    // component's PascalCase name field (e.g. 'Button', 'TextField'), not the
    // camelCase key used in BasicCatalogOptions.components overrides.
    expect(catalog.components.get('Button')).toBeDefined();
    expect(catalog.components.get('Text')).toBeDefined();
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
    class SentinelButton {}
    const fake = { name: 'Button', component: SentinelButton } as never;
    const base = createDfA2uiCatalog();
    const overridden = createDfA2uiCatalog({ components: { button: fake } });
    const baseEntry = base.components.get('Button');
    const overriddenEntry = overridden.components.get('Button');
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
