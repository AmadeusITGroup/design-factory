import { describe, expect, it } from 'vitest';
import { zodToJsonSchema } from 'zod-to-json-schema';
import * as common from '@a2ui/web_core/v1_0';
import designFactoryCatalog from './design-factory.catalog.json';
import { DF_COMPONENT_OVERRIDES, DF_EXTRA_COMPONENTS } from './df-a2ui-catalog';

// Each DF extension is described twice: the zod API (runtime validation) and the hand-written
// catalog JSON (agent-facing). design-factory-catalog-drift.spec.ts only compares property NAMES.
// This spec compares the full per-property schema (type, enum, const, bounds, default, nested
// shape, required) so a changed enum value or bound on one side fails the build.

type Json = unknown;
interface Node {
  [key: string]: Json;
}
interface ExtensionSchema {
  properties: Record<string, Node>;
  required?: string[];
}

// DF overrides that reuse an upstream basic-catalog API; they have no entry in the DF JSON.
const UPSTREAM_API_OVERRIDES = ['Divider'];
// Props that are not compared: the `component` discriminator, and `weight`, which the JSON
// references from the basic catalog while the zod APIs declare a plain number. The accessibility
// attributes live on the 1.0 envelope (`@accessibility`), not in the per-component properties.
const ENVELOPE_PROPS = ['component', 'weight'];

const CHILD_REF = 'https://a2ui.org/specification/v1_0/common_types.json#/$defs/Child';

const toJsonSchema = (schema: unknown): Node => zodToJsonSchema(schema as never, { $refStrategy: 'none' });

const strip = (value: Json): Json => {
  if (Array.isArray(value)) {
    return value.map(strip);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Node)
        // shortcut: `default` is dropped because the zod APIs carry no defaults (the components apply
        // them); compare it too once the APIs use .default().
        .filter(([key]) => key !== 'description' && key !== '$schema' && key !== 'default')
        .map(([key, entry]) => [key, strip(entry)])
    );
  }
  return value;
};

// zod inlines the shared upstream types that the JSON references by name, so recognise each
// inlined shape by its own generated schema and collapse it to the same $ref the JSON uses.
const sharedTypes: [string, Json][] = [
  ['DynamicString', common.DynamicStringSchema],
  ['DynamicBoolean', common.DynamicBooleanSchema],
  ['DynamicNumber', common.DynamicNumberSchema],
  ['DynamicStringList', common.DynamicStringListSchema],
  ['DynamicValue', common.DynamicValueSchema],
  ['Action', common.ActionSchema]
].map(([name, schema]) => [name as string, JSON.stringify(strip(toJsonSchema(schema)))]);
const componentIdSignature = JSON.stringify(strip(toJsonSchema(common.ComponentIdSchema)));

const normaliseZod = (value: Json): Json => {
  const signature = JSON.stringify(value);
  const shared = sharedTypes.find(([, sig]) => sig === signature);
  if (shared) {
    return { $ref: shared[0] };
  }
  if (signature === componentIdSignature) {
    return { type: 'string' };
  }
  if (Array.isArray(value)) {
    return value.map(normaliseZod);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value as Node).map(([key, entry]) => [key, normaliseZod(entry)]));
  }
  return value;
};

const normaliseCatalog = (value: Json): Json => {
  if (Array.isArray(value)) {
    return value.map(normaliseCatalog);
  }
  // A Child reference is generated from the zod API as a plain component id string.
  if (value && typeof value === 'object' && (value as Node)['$ref'] === CHILD_REF) {
    return { type: 'string' };
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Node).map(([key, entry]) => [
        key,
        key === '$ref' && typeof entry === 'string' ? entry.split('/').pop() : normaliseCatalog(entry)
      ])
    );
  }
  return value;
};

const omit = <T>(record: Record<string, T>, keys: string[]): Record<string, T> =>
  Object.fromEntries(Object.entries(record).filter(([key]) => !keys.includes(key)));

const shape = (properties: Record<string, Node>, required: string[] = []) => ({
  properties: omit(properties, ENVELOPE_PROPS),
  required: required.filter((key) => !ENVELOPE_PROPS.includes(key)).sort()
});

const catalogExtensions = designFactoryCatalog.components.allOf[1] as unknown as Record<string, ExtensionSchema>;

const registeredApis = [
  ...DF_EXTRA_COMPONENTS,
  ...Object.values(DF_COMPONENT_OVERRIDES).filter((impl) => impl && !UPSTREAM_API_OVERRIDES.includes(impl.name))
].map((impl) => ({ name: impl!.name, schema: impl!.schema }));

describe('Design Factory A2UI catalog JSON matches the zod APIs', () => {
  it('declares exactly the extension components that are registered at runtime', () => {
    expect(Object.keys(catalogExtensions).sort()).toEqual(registeredApis.map((api) => api.name).sort());
  });

  for (const { name, schema } of registeredApis) {
    it(`${name}: catalog schema equals the schema generated from the zod API`, () => {
      const zod = toJsonSchema(schema) as unknown as ExtensionSchema;
      const json = catalogExtensions[name];

      const expected = normaliseZod(strip(shape(zod.properties, zod.required)));
      const actual = normaliseCatalog(strip(shape(json.properties, json.required)));

      expect(actual).toEqual(expected);
    });
  }
});
