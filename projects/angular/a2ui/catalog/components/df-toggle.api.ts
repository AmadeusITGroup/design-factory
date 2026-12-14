import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

// Reuse the upstream dynamic-value and action schemas; widen to ZodTypeAny to avoid the
// TS2589 (excessively deep) error when the literal types are composed here.
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;
const DynamicBooleanSchema = common.DynamicBooleanSchema as unknown as z.ZodTypeAny;
const ActionSchema = common.ActionSchema as unknown as z.ZodTypeAny;

const ToggleSchema = z
  .object({
    value: DynamicBooleanSchema.default(false),
    label: DynamicStringSchema.optional(),
    onLabel: DynamicStringSchema.optional(),
    offLabel: DynamicStringSchema.optional(),
    disabled: DynamicBooleanSchema.default(false).optional(),
    action: ActionSchema.optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const ToggleApiDefinition = {
  name: 'Toggle',
  schema: ToggleSchema
};

export const ToggleApi = ToggleApiDefinition as unknown as ComponentApi;
