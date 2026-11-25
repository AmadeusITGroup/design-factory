import { describe, expect, it } from 'vitest';
import { z } from 'zod/v3';
import designFactoryCatalog from './design-factory.catalog.json';
import { DF_COMPONENT_OVERRIDES, DF_EXTRA_COMPONENTS } from './df-a2ui-catalog';
import { AlertApi } from './components/df-alert.api';
import { buildSourceCatalog, DF_CATALOG_EXTENSION_APIS } from './generate-extension-catalog';

// The extension components of design-factory.catalog.json are GENERATED from their zod APIs
// (scripts/generate-standalone-catalog.mjs, run by the package build). The committed file is
// the generator's output, so this spec is the freshness check: it fails when an API changed
// and the catalog was not regenerated (`npm run build -w projects/angular/a2ui`, or
// `npx tsx projects/angular/a2ui/scripts/generate-standalone-catalog.mjs`).

// DF overrides that reuse an upstream basic-catalog API; they have no entry in the DF JSON.
const UPSTREAM_API_OVERRIDES = ['Divider'];

describe('Design Factory A2UI catalog JSON is generated from the zod APIs', () => {
  it('generates every extension that is registered at runtime, and nothing else', () => {
    const registered = [
      ...DF_EXTRA_COMPONENTS,
      ...Object.values(DF_COMPONENT_OVERRIDES).filter((impl) => impl && !UPSTREAM_API_OVERRIDES.includes(impl.name))
    ].map((impl) => impl!.name);

    expect(DF_CATALOG_EXTENSION_APIS.map((api) => api.name).sort()).toEqual(registered.sort());
  });

  it('matches the committed catalog JSON', () => {
    // Regenerate with the build when this fails.
    expect(buildSourceCatalog()).toEqual(designFactoryCatalog);
  });

  it('detects an API change that was not regenerated', () => {
    const alertSchema = AlertApi.schema as unknown as z.ZodObject<z.ZodRawShape>;
    const changedAlert = {
      name: 'Alert',
      schema: alertSchema.extend({ type: z.enum(['success', 'info', 'warning', 'error', 'tip']).default('warning') })
    };
    const apis = DF_CATALOG_EXTENSION_APIS.map((api) => (api.name === 'Alert' ? changedAlert : api));

    expect(buildSourceCatalog(apis)).not.toEqual(designFactoryCatalog);
  });
});
