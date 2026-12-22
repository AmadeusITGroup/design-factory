import { mkdir, readFile, writeFile } from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { format, resolveConfig } from 'prettier';
import { buildSourceCatalog, serializeCatalog } from '../catalog/generate-extension-catalog.ts';

const packageRoot = fileURLToPath(new URL('..', import.meta.url));
const require = createRequire(import.meta.url);
const webCoreV10Root = dirname(require.resolve('@a2ui/web_core/v1_0'));
const sourceCatalogPath = join(packageRoot, 'catalog/design-factory.catalog.json');
const commonTypesPath = join(webCoreV10Root, 'schemas/common_types.json');
const basicCatalogPath = join(webCoreV10Root, 'schemas/catalogs/basic/catalog.json');
const outputCatalogPath = join(packageRoot, 'dist/catalog/design-factory.standalone.catalog.json');
const portalCatalogPath = join(packageRoot, '../../portal/portal-app/assets/a2ui/1.0/catalog.json');
const portalSourceCatalogPath = join(packageRoot, '../../portal/portal-app/assets/a2ui/1.0/source.catalog.json');

// The extension components are generated from their zod APIs; the committed source catalog is rewritten.
const source = buildSourceCatalog();
const common = JSON.parse(await readFile(commonTypesPath, 'utf-8'));
const basic = JSON.parse(await readFile(basicCatalogPath, 'utf-8'));

// Rewrite external refs (absolute a2ui.org URLs or relative common_types.json#/catalog.json#)
// to the catalog's own inlined $defs, so the standalone catalog is self-contained and
// validates offline against a single document.
// Rewrite external refs to the catalog's own inlined $defs:
//  - common_types.json#/$defs/X                     -> #/$defs/X
//  - catalog.json#/components                        -> #/components (source allOf base)
//  - .../catalogs/basic/catalog.json#/$defs/X        -> #/$defs/X   (Weight, anyComponent, etc.)
const REF_DEFS =
  /^(https:\/\/a2ui\.org\/specification\/v1_0\/)?(common_types\.json|(catalogs\/basic\/)?catalog\.json)#\/\$defs\//;
const REF_OTHER = /^(https:\/\/a2ui\.org\/specification\/v1_0\/)?(common_types|catalog)\.json#/;
const inlineRefs = (value) =>
  JSON.parse(JSON.stringify(value), (key, entry) =>
    key === '$ref' && typeof entry === 'string' ? entry.replace(REF_DEFS, '#/$defs/').replace(REF_OTHER, '#') : entry
  );

// Reuse the component schemas the basic catalog already publishes, then layer the DF
// extensions defined in the source catalog's allOf[1] on top (same-name entries, such as
// Card, replace the basic one).
const components = {
  ...inlineRefs(basic.components),
  ...inlineRefs(source.components.allOf[1])
};

// `Surface` is the reserved root component of 1.0 common types. A catalog's $defs may hold
// only leaf types, so it is not inlined; no component references it.
const { Surface: _surface, ...commonDefs } = common.$defs;

const standaloneCatalog = {
  $schema: basic.$schema,
  ...source,
  $id: source.catalogId,
  components,
  functions: inlineRefs(basic.functions),
  $defs: {
    ...inlineRefs(commonDefs),
    ...inlineRefs(basic.$defs), // Weight, anyFunction, anyComponent
    anyComponent: { oneOf: Object.keys(components).map((name) => ({ $ref: `#/components/${name}` })) }
  }
};

// The portal assets are committed byte-for-byte (prettier-ignored), so the release build's git diff guard holds.
const standaloneCatalogJson = serializeCatalog(standaloneCatalog);
const sourceCatalogJson = serializeCatalog(source);
// The package source catalog is a hand-reviewed file: it is committed prettier-formatted, like any other JSON.
const formattedSourceCatalogJson = await format(sourceCatalogJson, {
  ...(await resolveConfig(sourceCatalogPath)),
  filepath: sourceCatalogPath
});

await mkdir(dirname(outputCatalogPath), { recursive: true });
await mkdir(dirname(portalCatalogPath), { recursive: true });
await writeFile(outputCatalogPath, standaloneCatalogJson, 'utf-8');
await writeFile(portalCatalogPath, standaloneCatalogJson, 'utf-8');
await writeFile(sourceCatalogPath, formattedSourceCatalogJson, 'utf-8');
await writeFile(portalSourceCatalogPath, sourceCatalogJson, 'utf-8');
