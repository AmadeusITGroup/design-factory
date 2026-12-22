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
import { DfCheckBoxComponent } from './components/df-checkbox.component';
import { DfChoicePickerComponent } from './components/df-choice-picker.component';
import { DfSliderComponent } from './components/df-slider.component';
import { DfTextFieldComponent } from './components/df-text-field.component';
import { DfToggleComponent } from './components/df-toggle.component';
import { provideDfA2UI } from '../provide-df-a2ui';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

describe('DfA2uiCatalog', () => {
  it('wires each override to its Design Factory renderer component', () => {
    // Assert the actual renderer behind each override, not just that the entry exists:
    // a `.toBeDefined()` check would still pass if `component: Df<X>Component` were dropped,
    // leaving the override registered but rendering nothing.
    expect(DF_COMPONENT_OVERRIDES['divider']?.component).toBe(DfDividerComponent);
    expect(DF_COMPONENT_OVERRIDES['checkBox']?.component).toBe(DfCheckBoxComponent);
    expect(DF_COMPONENT_OVERRIDES['choicePicker']?.component).toBe(DfChoicePickerComponent);
    expect(DF_COMPONENT_OVERRIDES['slider']?.component).toBe(DfSliderComponent);
    expect(DF_COMPONENT_OVERRIDES['textField']?.component).toBe(DfTextFieldComponent);
  });

  it('exposes the DF schema extensions (disabled/indeterminate) on CheckBox and ChoicePicker', () => {
    // The DF overrides spread extended Apis that add optional props the upstream schema lacks.
    // Assert the registered schema accepts them, and still accepts a payload without them
    // (backward compatibility), so a regression dropping the extension fails here.
    const catalog = createDfA2uiCatalog();
    const checkBox = catalog.components.get('CheckBox');
    expect(checkBox?.schema.safeParse({ label: 'x', value: true, disabled: true, indeterminate: true }).success).toBe(
      true
    );
    expect(checkBox?.schema.safeParse({ label: 'x', value: true }).success).toBe(true);

    const choicePicker = catalog.components.get('ChoicePicker');
    expect(
      choicePicker?.schema.safeParse({
        options: [{ label: 'A', value: 'a', disabled: true }],
        value: ['a'],
        disabled: true
      }).success
    ).toBe(true);
    expect(choicePicker?.schema.safeParse({ options: [{ label: 'A', value: 'a' }], value: ['a'] }).success).toBe(true);
  });

  it('exposes the DF schema extensions on Slider and TextField, keeping them optional', () => {
    const catalog = createDfA2uiCatalog();
    const slider = catalog.components.get('Slider');
    expect(
      slider?.schema.safeParse({ value: 1, max: 10, valueText: '{value}%', disabled: true, readonly: false }).success
    ).toBe(true);
    expect(slider?.schema.safeParse({ value: 1, max: 10 }).success).toBe(true);

    const textField = catalog.components.get('TextField');
    expect(textField?.schema.safeParse({ label: 'x', value: '', helpText: 'Hint' }).success).toBe(true);
    expect(textField?.schema.safeParse({ label: 'x', value: '' }).success).toBe(true);
  });

  it('resolves each override under its PascalCase catalog name', () => {
    // The camelCase override key ('checkBox') is re-indexed by BasicCatalogBase under the
    // PascalCase name carried by the spread Api object ('CheckBox'), which is how agent
    // surfaces reference the component. Assert the DF renderer resolves under that name.
    const catalog = createDfA2uiCatalog();
    expect(catalog.components.get('Divider')?.component).toBe(DfDividerComponent);
    expect(catalog.components.get('CheckBox')?.component).toBe(DfCheckBoxComponent);
    expect(catalog.components.get('ChoicePicker')?.component).toBe(DfChoicePickerComponent);
    expect(catalog.components.get('Slider')?.component).toBe(DfSliderComponent);
    expect(catalog.components.get('TextField')?.component).toBe(DfTextFieldComponent);
  });

  it('registers the Card DF component override with its renderer', () => {
    expect(DF_COMPONENT_OVERRIDES['card']?.component).toBe(DfCardComponent);
    expect(createDfA2uiCatalog().components.get('Card')?.component).toBe(DfCardComponent);
  });

  it('is a catalog containing the 18 basic components by default', () => {
    const catalog = createDfA2uiCatalog();
    expect(catalog).toBeInstanceOf(DfA2uiCatalog);
    // BasicCatalogBase registers the 18 basic components; the map key is the
    // component's PascalCase name field (e.g. 'Button', 'TextField'), not the
    // camelCase key used in BasicCatalogOptions.components overrides.
    expect(catalog.components.get('Button')).toBeDefined();
    expect(catalog.components.get('Text')).toBeDefined();
    expect(catalog.components.get('Divider')).toBeDefined();
    expect(catalog.components.get('Modal')).toBeDefined();
    expect(catalog.components.get('TextField')).toBeDefined();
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
    class SentinelTextField {}
    const fake = { name: 'TextField', component: SentinelTextField } as never;
    const base = createDfA2uiCatalog();
    const overridden = createDfA2uiCatalog({ components: { textField: fake } });
    const baseEntry = base.components.get('TextField');
    const overriddenEntry = overridden.components.get('TextField');
    expect(overriddenEntry).toBeDefined();
    expect(overriddenEntry).not.toBe(baseEntry);
    expect(overriddenEntry?.component).toBe(SentinelTextField);
    expect(baseEntry?.component).toBe(DfTextFieldComponent);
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
