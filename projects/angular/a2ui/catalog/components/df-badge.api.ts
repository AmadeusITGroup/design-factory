import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

// Reuse the upstream dynamic-value and action schemas; widen to ZodTypeAny to avoid the
// TS2589 (excessively deep) error when the literal types are composed here.
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;

const BadgeSchema = z
  .object({
    text: DynamicStringSchema,
    type: z
      .enum(['success', 'info', 'warning', 'danger', 'neutral', 'tip', 'chromatic1', 'chromatic2', 'white'])
      .default('info')
      .describe('Use white only on dark or image backgrounds.')
      .optional(),
    appearance: z
      .enum(['solid', 'dot'])
      .default('solid')
      .describe('Use dot only for dynamic states such as Active, Pending or Failed, never for categorization.')
      .optional(),
    iconClass: z.string().describe('Font Awesome classes of an optional decorative leading icon.').optional(),
    size: z.enum(['sm', 'md', 'lg']).default('md').optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const BadgeApiDefinition = {
  name: 'Badge',
  schema: BadgeSchema
};

export const BadgeApi = BadgeApiDefinition as unknown as ComponentApi;
