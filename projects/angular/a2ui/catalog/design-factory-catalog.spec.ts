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
    properties: Record<
      'component' | 'title' | 'subtitle' | 'items' | 'value' | 'max' | 'label' | 'description',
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

  it('declares the DF proprietary Rating extension', () => {
    const rating = (designFactoryCatalog.components.allOf[1] as unknown as Record<string, { allOf: unknown[] }>)[
      'Rating'
    ];
    // Like the basic inputs, Rating mixes in Checkable and keeps its own props in the second entry.
    expect(rating.allOf[0]).toEqual({ $ref: 'https://a2ui.org/specification/v1_0/common_types.json#/$defs/Checkable' });
    const ratingSchema = rating.allOf[1] as Discriminator;

    expect(ratingSchema.properties.component.const).toBe('Rating');
    expect(ratingSchema.properties.value.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicNumber'
    );
    expect(ratingSchema.properties.max.type).toBe('integer');
    expect(ratingSchema.properties.label.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(ratingSchema.properties.description.$ref).toBe(
      'https://a2ui.org/specification/v1_0/common_types.json#/$defs/DynamicString'
    );
    expect(ratingSchema.required).toEqual(['component', 'value']);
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
