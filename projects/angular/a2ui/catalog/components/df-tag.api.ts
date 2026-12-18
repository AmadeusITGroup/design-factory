import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

// Reuse the upstream dynamic-value and action schemas; widen to ZodTypeAny to avoid the
// TS2589 (excessively deep) error when the literal types are composed here.
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;
const DynamicBooleanSchema = common.DynamicBooleanSchema as unknown as z.ZodTypeAny;
const ActionSchema = common.ActionSchema as unknown as z.ZodTypeAny;

const TagSchema = z
  .object({
    text: DynamicStringSchema,
    type: z
      .enum(['success', 'info', 'warning', 'danger', 'neutral', 'tip', 'chromatic1', 'chromatic2', 'white'])
      .default('info')
      .optional(),
    appearance: z.enum(['soft', 'outline']).default('soft').optional(),
    size: z.enum(['md', 'lg']).default('md').optional(),
    mode: z.enum(['closable', 'actionable']).default('closable').optional(),
    disabled: DynamicBooleanSchema.default(false).optional(),
    action: ActionSchema.optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const TagApiDefinition = {
  name: 'Tag',
  schema: TagSchema
};

export const TagApi = TagApiDefinition as unknown as ComponentApi;
