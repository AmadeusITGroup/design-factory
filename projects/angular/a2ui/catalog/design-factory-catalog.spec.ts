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
  type SchemaProp = { const?: string; $ref?: string; type?: string; enum?: string[] };
  interface Discriminator {
    properties: Record<
      'component' | 'title' | 'subtitle' | 'items' | 'text' | 'appearance' | 'size' | 'value' | 'max',
      SchemaProp
    >;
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

  it('declares the DF proprietary Badge extension', () => {
    const badgeSchema = discriminator('Badge');

    expect(badgeSchema.properties.component.const).toBe('Badge');
    expect(badgeSchema.properties.text.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(badgeSchema.properties.appearance.enum).toEqual(['solid', 'dot']);
    expect(badgeSchema.required).toEqual(['component', 'text']);
  });

  it('declares the DF proprietary Tag extension', () => {
    const tagSchema = discriminator('Tag');

    expect(tagSchema.properties.component.const).toBe('Tag');
    expect(tagSchema.properties.text.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(tagSchema.properties.appearance.enum).toEqual(['soft', 'outline']);
    expect(tagSchema.properties.size.enum).toEqual(['md', 'lg']);
    expect(tagSchema.required).toEqual(['component', 'text']);
  });

  it('declares the DF proprietary Toggle extension', () => {
    const toggleSchema = discriminator('Toggle');

    expect(toggleSchema.properties.component.const).toBe('Toggle');
    expect(toggleSchema.properties.value.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicBoolean'
    );
    expect(toggleSchema.required).toEqual(['component', 'value']);
  });

  it('declares the DF proprietary Rating extension', () => {
    const ratingSchema = discriminator('Rating');

    expect(ratingSchema.properties.component.const).toBe('Rating');
    expect(ratingSchema.properties.value.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicNumber'
    );
    expect(ratingSchema.properties.max.type).toBe('integer');
    expect(ratingSchema.required).toEqual(['component', 'value']);
  });

  it('matches runtime extension component names', () => {
    const runtimeComponents = Array.from(createDfA2uiCatalog().components.keys());
    const extensionComponents = designFactoryCatalog.components.allOf[1];

    for (const component of Object.keys(extensionComponents)) {
      expect(runtimeComponents).toContain(component);
    }
  });
});
