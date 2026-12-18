import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

// Reuse the upstream dynamic-value and action schemas; widen to ZodTypeAny to avoid the
// TS2589 (excessively deep) error when the literal types are composed here.
const DynamicNumberSchema = common.DynamicNumberSchema as unknown as z.ZodTypeAny;
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;
const DynamicBooleanSchema = common.DynamicBooleanSchema as unknown as z.ZodTypeAny;
const ActionSchema = common.ActionSchema as unknown as z.ZodTypeAny;

const RatingSchema = z
  .object({
    value: DynamicNumberSchema,
    label: DynamicStringSchema.optional(),
    description: DynamicStringSchema.optional(),
    max: z.number().int().positive().default(5).optional(),
    readonly: DynamicBooleanSchema.default(false).optional(),
    resettable: DynamicBooleanSchema.default(false).optional(),
    showValue: DynamicBooleanSchema.default(false).optional(),
    disabled: DynamicBooleanSchema.default(false).optional(),
    action: ActionSchema.optional(),
    // The upstream `Checkable` mixin: the binder evaluates the rules into `isValid` and `validationErrors`.
    '@checks': (common.CheckableSchema.shape['@checks'] as unknown as z.ZodTypeAny).optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const RatingApiDefinition = {
  name: 'Rating',
  schema: RatingSchema
};

export const RatingApi = RatingApiDefinition as unknown as ComponentApi;
