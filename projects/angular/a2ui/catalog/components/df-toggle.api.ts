import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import { ActionSchema, DynamicBooleanSchema, DynamicStringSchema } from './df-shared-schemas';

const ToggleSchema = z
  .object({
    value: DynamicBooleanSchema.default(false).describe(
      'On/off state, false when omitted. Bind it to a data path so user changes are written back to the model.'
    ),
    label: DynamicStringSchema.describe(
      "Required description label shown above the switch, naming the setting (for example 'Notifications'). It also names the switch unless an accessibility label is set."
    ),
    onLabel: DynamicStringSchema.optional().describe(
      "State label shown after the switch while it is on. Defaults to a localized 'On'."
    ),
    offLabel: DynamicStringSchema.optional().describe(
      "State label shown after the switch while it is off. Defaults to a localized 'Off'."
    ),
    disabled: DynamicBooleanSchema.default(false).describe(
      'Whether the toggle cannot be changed. Explain the unavailable state in nearby content.'
    ),
    action: ActionSchema.optional().describe(
      'Action dispatched when the toggle changes. The event context includes the new checked state.'
    ),
    weight: z.number().optional()
  })
  .strict()
  .describe(
    'Use Toggle for an immediate on/off setting that takes effect at once, such as enabling notifications, dark mode, or a feature flag. Choose it when the choice is binary and applies instantly. Do not use it for choices that need a submit step (use a checkbox), for mutually exclusive options (use radios), or for actions (use Button).'
  ) as z.ZodTypeAny;

const ToggleApiDefinition = {
  name: 'Toggle',
  schema: ToggleSchema
};

export const ToggleApi = ToggleApiDefinition as unknown as ComponentApi;
