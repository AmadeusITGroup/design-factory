import { z } from 'zod/v3';
import * as common from '@a2ui/web_core/v1_0';

/** Base of the `$ref` entries the catalog JSON uses for the shared A2UI types. */
export const COMMON_TYPES_REF = 'https://a2ui.org/specification/v1_0/common_types.json#/$defs/';

/**
 * Key stored on a schema's `_def` to tell the catalog generator to emit `$ref` instead of
 * inlining the schema. zod copies `_def` on `.describe()`, `.optional()` and friends, so
 * the tag survives them.
 */
export const DF_REF_KEY = 'dfRef';

// Re-created (not mutated) so the upstream schemas stay untouched. Widened to ZodTypeAny to
// avoid the TS2589 (excessively deep) error when the upstream literal types are composed.
const tagged = (name: string, schema: unknown): z.ZodTypeAny => {
  const source = schema as z.ZodTypeAny;
  const Schema = source.constructor as new (def: unknown) => z.ZodTypeAny;
  return new Schema({ ...source._def, [DF_REF_KEY]: COMMON_TYPES_REF + name });
};

// Shared by every df-*.api.ts so the zod APIs and the generated catalog reference the same types.
export const ActionSchema = tagged('Action', common.ActionSchema);
export const DynamicStringSchema = tagged('DynamicString', common.DynamicStringSchema);
export const DynamicBooleanSchema = tagged('DynamicBoolean', common.DynamicBooleanSchema);

/**
 * A reference to a child component. The `REF:` description marks it for the binder, which then
 * resolves the property to a Child node; the generator strips the marker from the catalog text.
 */
export const childRef = (description: string): z.ZodTypeAny =>
  tagged('Child', common.ChildSchema).describe(`REF:#/$defs/Child|${description}`);
