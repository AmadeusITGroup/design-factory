import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

// Reuse the upstream dynamic-value and action schemas; widen to ZodTypeAny to avoid the
// TS2589 (excessively deep) error when the literal types are composed here.
const DynamicBooleanSchema = common.DynamicBooleanSchema as unknown as z.ZodTypeAny;
const ActionSchema = common.ActionSchema as unknown as z.ZodTypeAny;
// Marked as a child reference, so the binder resolves each item body to a Child node.
const ChildSchema = common.ChildSchema.describe(
  'REF:#/$defs/Child|The ID of the component rendered inside the panel body.'
) as unknown as z.ZodTypeAny;

// A button shown in the item header. DF makes the header non-clickable in this variant, so only
// the toggle arrow and this button are interactive.
const HeaderActionSchema = z
  .object({
    label: z.string(),
    action: ActionSchema
  })
  .strict();

// Item fields are literal: the renderer reads them off the plain items array and never
// runs them through the data-model binder, so they are not advertised as dynamic.
// Only `child` is a reference, resolved by the binder.
const AccordionItemSchema = z
  .object({
    id: z.string().optional(),
    title: z.string(),
    child: ChildSchema,
    subtitle: z.string().optional(),
    expanded: z.boolean().optional(),
    disabled: z.boolean().optional(),
    iconClass: z.string().optional(),
    number: z.string().optional(),
    headerAction: HeaderActionSchema.optional()
  })
  .strict();

const AccordionSchema = z
  .object({
    items: z.array(AccordionItemSchema).min(1),
    closeOthers: DynamicBooleanSchema.optional(),
    size: z.enum(['sm', 'md', 'lg']).optional(),
    arrowPosition: z.enum(['start', 'end']).optional(),
    addon: z.enum(['none', 'icon', 'number']).optional(),
    subtitleType: z.enum(['none', 'inline', 'block']).optional(),
    separator: DynamicBooleanSchema.optional(),
    itemHeadingLevel: z.number().int().min(1).max(6).optional(),
    action: ActionSchema.optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const AccordionApiDefinition = {
  name: 'Accordion',
  schema: AccordionSchema
};

export const AccordionApi = AccordionApiDefinition as unknown as ComponentApi;
