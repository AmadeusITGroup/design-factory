import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

// Reuse the upstream dynamic-value schemas. A plain import triggers TS2589
// (excessively deep) when the literal types are composed here, so widen to ZodTypeAny.
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;
const DynamicBooleanSchema = common.DynamicBooleanSchema as unknown as z.ZodTypeAny;
const ActionSchema = common.ActionSchema as unknown as z.ZodTypeAny;

const AlertSchema = z
  .object({
    title: DynamicStringSchema,
    details: DynamicStringSchema.optional(),
    type: z.enum(['success', 'info', 'warning', 'danger', 'tip']).optional(),
    appearance: z.enum(['default', 'banner']).optional(),
    size: z.enum(['sm', 'md', 'lg']).optional(),
    expandable: DynamicBooleanSchema.optional(),
    expanded: DynamicBooleanSchema.optional(),
    dismissible: DynamicBooleanSchema.optional(),
    action: ActionSchema.optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const AlertApiDefinition = {
  name: 'Alert',
  schema: AlertSchema
};

export const AlertApi = AlertApiDefinition as unknown as ComponentApi;
