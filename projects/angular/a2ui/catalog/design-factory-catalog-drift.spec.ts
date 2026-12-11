import { describe, expect, it } from 'vitest';
import designFactoryCatalog from './design-factory.catalog.json';
import { AccordionApi } from './components/df-accordion.api';
import { AlertApi } from './components/df-alert.api';
import { DfCardApi } from './components/df-card.api';

// Each DF extension is described twice: the zod API (runtime validation) and the JSON
// catalog (agent-facing / backend validation). The runtime catalog spec only checks that
// the component NAMES match, so property sets can silently drift apart. This guards that
// the two descriptions expose the same props.
describe('Design Factory A2UI catalog does not drift from the zod APIs', () => {
  function propertyKeys(schema: unknown): string[] {
    if (
      schema === null ||
      typeof schema !== 'object' ||
      !('shape' in schema) ||
      schema.shape === null ||
      typeof schema.shape !== 'object'
    ) {
      throw new Error('Expected a Zod object schema');
    }
    return Object.keys(schema.shape);
  }

  const extensions = designFactoryCatalog.components.allOf[1] as unknown as Record<
    string,
    { properties: Record<string, unknown> }
  >;

  const apis = [
    { name: 'Accordion', schema: AccordionApi.schema },
    { name: 'Alert', schema: AlertApi.schema },
    { name: 'Card', schema: DfCardApi.schema }
  ];

  for (const { name, schema } of apis) {
    it(`${name}: catalog properties match the zod API`, () => {
      const zodKeys = propertyKeys(schema).sort();
      // The catalog discriminator adds `component`; the 1.0 envelope (`id`, `@accessibility`,
      // `@metadata`) is split off before the schema runs, so compare only the component props.
      const catalogKeys = Object.keys(extensions[name].properties)
        .filter((k) => k !== 'component')
        .sort();
      expect(catalogKeys).toEqual(zodKeys);
    });

    // The envelope mixins are not component properties, so the strict runtime schema must not
    // declare them; a bare `accessibility` would be a custom property shadowing the mixin.
    it(`${name}: runtime schema does not declare envelope mixins`, () => {
      const zodKeys = propertyKeys(schema);
      expect(zodKeys).not.toContain('accessibility');
      expect(zodKeys).not.toContain('@accessibility');
    });
  }
});
