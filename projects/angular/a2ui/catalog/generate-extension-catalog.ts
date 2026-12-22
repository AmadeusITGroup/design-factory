import { ignoreOverride, zodToJsonSchema } from 'zod-to-json-schema';
import type { ZodTypeAny } from 'zod/v3';
import { A2UI_SPEC_VERSION, DF_A2UI_CATALOG_ID } from './catalog-constants';
import { AccordionApi } from './components/df-accordion.api';
import { AlertApi } from './components/df-alert.api';
import { DfCardApi } from './components/df-card.api';
import { ToggleApi } from './components/df-toggle.api';
import { DF_REF_KEY } from './components/df-shared-schemas';

// Single source of truth for the DF extension components of the catalog JSON. Imported by
// scripts/generate-standalone-catalog.mjs and by the parity spec, so it must not import Angular.

/** DF extension APIs, in catalog order. A registered extension that is missing here fails the parity spec. */
export const DF_CATALOG_EXTENSION_APIS: readonly { name: string; schema: unknown }[] = [
  AccordionApi,
  AlertApi,
  DfCardApi,
  ToggleApi
];

// The A2UI 1.0 spec folder name is `v1_0`.
const SPEC_URL = `https://a2ui.org/specification/v${A2UI_SPEC_VERSION.replace('.', '_')}`;
// The weight is declared by the basic catalog; the zod APIs only carry it so the binder resolves it.
const WEIGHT_REF = `${SPEC_URL}/catalogs/basic/catalog.json#/$defs/Weight`;
// Marker the binder reads on a child reference: `REF:#/$defs/Child|<description>`.
const BINDER_REF_MARKER = /^REF:[^|]*\|/;

const toJsonSchema = (schema: unknown) =>
  zodToJsonSchema(schema as ZodTypeAny, {
    $refStrategy: 'none',
    override: (def) => {
      const { [DF_REF_KEY]: ref, description } = def as unknown as Record<string, unknown>;
      return typeof ref === 'string'
        ? { $ref: ref, ...(typeof description === 'string' ? { description } : {}) }
        : ignoreOverride;
    }
  }) as unknown as {
    description?: string;
    properties: Record<string, unknown>;
    required?: string[];
  };

// Drops the binder marker from descriptions, at any depth.
const cleanDescriptions = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(cleanDescriptions);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        key === 'description' && typeof entry === 'string'
          ? entry.replace(BINDER_REF_MARKER, '')
          : cleanDescriptions(entry)
      ])
    );
  }
  return value;
};

// Key order of a schema keyword object, so the output matches the committed JSON. Keys not listed
// keep their relative order after the listed ones; maps of names (`properties`) are never reordered.
const KEYWORD_ORDER = ['$ref', 'type', 'const', 'enum', 'minItems', 'minimum', 'maximum', 'default', 'description'];
const rank = (key: string) => {
  const index = KEYWORD_ORDER.indexOf(key);
  return index < 0 ? KEYWORD_ORDER.length : index;
};
const orderKeywords = (value: unknown, isNameMap = false): unknown => {
  if (Array.isArray(value)) return value.map((entry) => orderKeywords(entry));
  if (value && typeof value === 'object') {
    const entries = Object.entries(value);
    return Object.fromEntries(
      (isNameMap ? entries : entries.sort(([a], [b]) => rank(a) - rank(b))).map(([key, entry]) => [
        key,
        orderKeywords(entry, key === 'properties' && !isNameMap)
      ])
    );
  }
  return value;
};

// A 1.0 component is declared like a basic catalog one: the discriminator, the properties and the
// required list sit directly in the definition (the envelope is composed by the catalog).
const extensionSchema = ({ name, schema }: { name: string; schema: unknown }) => {
  const { description, properties, required = [] } = toJsonSchema(schema);
  const { weight: _weight, ...own } = properties;
  return orderKeywords(
    cleanDescriptions({
      type: 'object',
      ...(description ? { description } : {}),
      properties: { component: { const: name }, ...own, weight: { $ref: WEIGHT_REF } },
      required: ['component', ...required.filter((key) => key !== 'weight')]
    })
  );
};

/** The source catalog: the basic catalog by `$ref` plus the DF extensions generated from their zod APIs. */
export const buildSourceCatalog = (apis: readonly { name: string; schema: unknown }[] = DF_CATALOG_EXTENSION_APIS) => ({
  $id: DF_A2UI_CATALOG_ID.replace('/catalog.json', '/source.catalog.json'),
  catalogId: DF_A2UI_CATALOG_ID,
  protocolVersion: A2UI_SPEC_VERSION,
  title: 'Design Factory A2UI Catalog',
  description:
    'The A2UI Basic Catalog with Design Factory renderers, plus the Design Factory only Accordion, Alert and Toggle components.',
  components: {
    allOf: [
      { $ref: `${SPEC_URL}/catalogs/basic/catalog.json#/components` },
      Object.fromEntries(apis.map((api) => [api.name, extensionSchema(api)]))
    ]
  }
});

export const serializeCatalog = (catalog: unknown) => JSON.stringify(catalog, null, 2) + '\n';
