import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import { DynamicBooleanSchema, DynamicStringSchema } from './df-shared-schemas';

const AlertSchema = z
  .object({
    title: DynamicStringSchema.describe(
      'Required concise message that states what happened or what the user should know. Start with the key point.'
    ),
    details: DynamicStringSchema.optional().describe(
      'Optional supporting text with context or follow up guidance. Keep it short and actionable.'
    ),
    type: z
      .enum(['success', 'info', 'warning', 'danger', 'tip'])
      .default('warning')
      .describe(
        'Semantic intent. Use success for completed actions, info for neutral status, warning for risks, danger for errors, and tip for helpful advice.'
      ),
    appearance: z
      .enum(['default', 'banner'])
      .optional()
      .describe(
        'Visual placement. Use default for contextual alerts near content. Use banner for page level messages that affect the whole screen.'
      ),
    size: z
      .enum(['sm', 'md', 'lg'])
      .optional()
      .describe('Visual size. Use md unless the surrounding layout requires a more compact or more prominent message.'),
    expandable: DynamicBooleanSchema.default(false).describe(
      'Whether details can be expanded and collapsed. Use when secondary information is useful but should not dominate the page.'
    ),
    expanded: DynamicBooleanSchema.default(false).describe(
      'Initial state for expandable details. Use true only when the details are immediately important.'
    ),
    weight: z.number().optional()
  })
  .strict()
  .describe(
    'Use Alert to communicate important contextual feedback such as success confirmations, warnings, errors, status changes, or tips. Choose it for short messages that should stay visible near the related task or as a page banner. Do not use it for long instructions, modal decisions, or inline field validation.'
  ) as z.ZodTypeAny;

const AlertApiDefinition = {
  name: 'Alert',
  schema: AlertSchema
};

export const AlertApi = AlertApiDefinition as unknown as ComponentApi;
