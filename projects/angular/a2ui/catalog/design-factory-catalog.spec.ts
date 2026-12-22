import { describe, expect, it } from 'vitest';
import designFactoryCatalog from './design-factory.catalog.json';
import { DF_A2UI_CATALOG_ID } from './catalog-constants';
import { createDfA2uiCatalog } from './df-a2ui-catalog';

describe('Design Factory A2UI catalog JSON', () => {
  it('extends the upstream basic catalog through components.allOf', () => {
    expect(designFactoryCatalog.catalogId).toBe(DF_A2UI_CATALOG_ID);
    expect(designFactoryCatalog.protocolVersion).toBe('1.0');
    expect(designFactoryCatalog.components.allOf[0].$ref).toBe(
      'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json#/components'
    );
  });

  it('uses the same catalog id as the runtime catalog', () => {
    expect(createDfA2uiCatalog().id).toBe(DF_A2UI_CATALOG_ID);
  });

  // Each DF extension is declared like a 1.0 basic component: the discriminator, the
  // properties and the required list sit directly in the definition.
  type SchemaProp = { const?: string; $ref?: string; type?: string };
  interface Discriminator {
    properties: Record<'component' | 'title' | 'subtitle' | 'items' | 'value', SchemaProp>;
    required: string[];
  }
  const discriminator = (name: string): Discriminator => {
    const extensionComponents = designFactoryCatalog.components.allOf[1] as unknown as Record<string, Discriminator>;
    return extensionComponents[name];
  };

  it('declares the DF proprietary Alert extension', () => {
    const alert = discriminator('Alert');
    expect(alert.properties.component.const).toBe('Alert');
    expect(alert.properties.title.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(alert.required).toEqual(['component', 'title']);
  });

  it('declares the DF proprietary Accordion extension', () => {
    const accordion = discriminator('Accordion');
    expect(accordion.properties.component.const).toBe('Accordion');
    expect(accordion.properties.items.type).toBe('array');
    expect(accordion.required).toEqual(['component', 'items']);
  });

  it('declares the DF Card extension', () => {
    const card = discriminator('Card');
    expect(card.properties.component.const).toBe('Card');
    // title/subtitle are dynamic so a templated List can bind them per row.
    expect(card.properties.title.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(card.properties.subtitle.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(card.required).toEqual(['component', 'child']);
  });

  interface RefProp {
    const?: string;
    $ref?: string;
    type?: string;
  }
  interface OverrideSchema {
    properties: {
      component: RefProp;
      label: RefProp;
      value: RefProp;
      disabled: RefProp;
      indeterminate: RefProp;
      options: RefProp & { items: { properties: { disabled: RefProp } } };
    };
    required: string[];
  }
  // An override of a checkable basic component composes Checkable (`@checks`) with its own definition.
  const overrideDefinition = (name: string) =>
    (designFactoryCatalog.components.allOf[1] as unknown as Record<string, { allOf: unknown[] }>)[name]
      .allOf[1] as OverrideSchema;
  const DYNAMIC = 'https://a2ui.org/specification/v1_0/common_types.json#/$defs/';

  it('declares the DF CheckBox override with its disabled and indeterminate extensions', () => {
    const checkBox = overrideDefinition('CheckBox');
    expect(checkBox.properties.component.const).toBe('CheckBox');
    // Upstream props preserved.
    expect(checkBox.properties.label.$ref).toBe(DYNAMIC + 'DynamicString');
    expect(checkBox.properties.value.$ref).toBe(DYNAMIC + 'DynamicBoolean');
    // DF-extended optional props are additive dynamic booleans, not in required.
    expect(checkBox.properties['disabled'].$ref).toBe(DYNAMIC + 'DynamicBoolean');
    expect(checkBox.properties.indeterminate.$ref).toBe(DYNAMIC + 'DynamicBoolean');
    expect(checkBox.required).toEqual(['component', 'label', 'value']);
  });

  it('declares the DF ChoicePicker override with group and per-option disabled extensions', () => {
    const choicePicker = overrideDefinition('ChoicePicker');
    expect(choicePicker.properties.component.const).toBe('ChoicePicker');
    expect(choicePicker.properties.options.type).toBe('array');
    // DF-extended group-level disabled, additive and optional.
    expect(choicePicker.properties['disabled'].$ref).toBe(DYNAMIC + 'DynamicBoolean');
    // DF-extended per-option disabled on the options[] item schema.
    expect(choicePicker.properties.options.items.properties['disabled'].$ref).toBe(DYNAMIC + 'DynamicBoolean');
    expect(choicePicker.required).toEqual(['component', 'options', 'value']);
  });

  it('declares the DF Slider override with valueText, disabled and readonly extensions', () => {
    const slider = overrideDefinition('Slider') as unknown as {
      properties: Record<string, RefProp>;
      required: string[];
    };
    expect(slider.properties['valueText'].$ref).toBe(DYNAMIC + 'DynamicString');
    expect(slider.properties['disabled'].$ref).toBe(DYNAMIC + 'DynamicBoolean');
    expect(slider.properties['readonly'].$ref).toBe(DYNAMIC + 'DynamicBoolean');
    expect(slider.required).toEqual(['component', 'value', 'max']);
  });

  it('declares the DF TextField override with the helpText extension', () => {
    const textField = overrideDefinition('TextField') as unknown as {
      properties: Record<string, RefProp>;
      required: string[];
    };
    expect(textField.properties['helpText'].$ref).toBe(DYNAMIC + 'DynamicString');
    expect(textField.required).toEqual(['component', 'label', 'value']);
  });

  it('declares the DF proprietary Toggle extension', () => {
    const toggleSchema = discriminator('Toggle');

    expect(toggleSchema.properties.component.const).toBe('Toggle');
    expect(toggleSchema.properties.value.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicBoolean'
    );
    expect(Object.keys(toggleSchema.properties)).toEqual(
      expect.arrayContaining(['label', 'onLabel', 'offLabel', 'weight'])
    );
    // Like TextField, Toggle requires its label: the guidelines show a visible label for every toggle.
    expect(toggleSchema.required).toEqual(['component', 'label']);
  });

  it('matches runtime extension component names', () => {
    const runtimeComponents = Array.from(createDfA2uiCatalog().components.keys());
    const extensionComponents = designFactoryCatalog.components.allOf[1];

    for (const component of Object.keys(extensionComponents)) {
      expect(runtimeComponents).toContain(component);
    }
  });
});
