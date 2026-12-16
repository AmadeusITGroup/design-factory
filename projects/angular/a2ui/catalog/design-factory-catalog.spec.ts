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

  interface NavigationSchema {
    properties: {
      component: { const?: string };
      title: { $ref?: string };
      modalType: { enum?: string[] };
      width: { enum?: string[] };
      actions: { $ref?: string };
      appearance: { enum?: string[] };
      tabs: { type?: string };
      alignment: { enum?: string[] };
    };
    required: string[];
  }

  it('declares the DF Modal extension props', () => {
    const modal = discriminator('Modal') as unknown as NavigationSchema;
    expect(modal.properties.component.const).toBe('Modal');
    expect(modal.properties.title.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(modal.properties.modalType.enum).toEqual(['default', 'info', 'warning', 'error']);
    expect(modal.properties.width.enum).toEqual(['sm', 'md', 'lg', 'xl']);
    expect(modal.properties.actions.$ref).toBe('https://a2ui.org/specification/v1_0/common_types.json#/$defs/Child');
    expect(modal.required).toEqual(['component', 'trigger', 'content', 'title']);
  });

  it('declares the DF Tabs extension props', () => {
    const tabs = discriminator('Tabs') as unknown as NavigationSchema;
    expect(tabs.properties.component.const).toBe('Tabs');
    expect(tabs.properties.tabs.type).toBe('array');
    expect(tabs.properties.alignment.enum).toEqual(['start', 'justified']);
    expect(tabs.properties.appearance.enum).toEqual(['basic', 'card']);
    expect(tabs.required).toEqual(['component', 'tabs']);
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
