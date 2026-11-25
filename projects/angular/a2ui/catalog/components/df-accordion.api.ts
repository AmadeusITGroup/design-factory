import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import { ActionSchema, childRef, DynamicBooleanSchema } from './df-shared-schemas';

// Item fields are literal: the renderer reads them off the plain items array and never
// runs them through the data-model binder, so they are not advertised as dynamic.
// Only `child` is a reference, resolved by the binder.
const AccordionItemSchema = z
  .object({
    id: z
      .string()
      .optional()
      .describe(
        'Stable item id used in actions and programmatic state. Provide one when the backend needs to identify which panel changed.'
      ),
    title: z
      .string()
      .describe('Required short panel heading. Use a phrase that tells users what content will be revealed.'),
    child: childRef(
      'Required component id rendered inside the panel body. Use child content for details, controls, or explanatory text.'
    ),
    subtitle: z
      .string()
      .optional()
      .describe('Optional secondary heading text. Use only when the title needs brief supporting context.'),
    expanded: z
      .boolean()
      .default(false)
      .describe(
        'Whether this panel is initially open. Open the most relevant item by default when it reduces user effort.'
      ),
    disabled: z
      .boolean()
      .default(false)
      .describe(
        'Whether this panel cannot be opened by the user. Use sparingly and explain the unavailable state in nearby content.'
      ),
    iconClass: z
      .string()
      .optional()
      .describe(
        'Optional Font Awesome icon class shown when addon is icon. Use only when icons help distinguish items.'
      ),
    number: z
      .string()
      .optional()
      .describe('Optional visible number shown when addon is number. Use for ordered steps or ranked items.')
  })
  .strict();

const AccordionSchema = z
  .object({
    items: z
      .array(AccordionItemSchema)
      .min(1)
      .describe('Accordion panels. Each item needs a concise title and a child component id for the collapsible body.'),
    closeOthers: DynamicBooleanSchema.default(false).describe(
      'Whether opening one item closes the others. Use true for focused reading or step based content. Use false when users may compare multiple sections.'
    ),
    size: z
      .enum(['sm', 'md', 'lg'])
      .optional()
      .describe(
        'Visual size. Use md by default, sm in dense panels, and lg when the accordion is a prominent page section.'
      ),
    arrowPosition: z
      .enum(['start', 'end'])
      .optional()
      .describe(
        'Chevron position. Use end for standard content sections. Use start when the chevron should lead scanning in dense lists.'
      ),
    addon: z
      .enum(['none', 'icon', 'number'])
      .optional()
      .describe(
        'Optional leading addon. Use none for simple lists, icon for recognizable categories, and number for ordered steps.'
      ),
    subtitleType: z
      .enum(['none', 'inline', 'block'])
      .optional()
      .describe(
        'How item subtitles are displayed. Use none when no subtitles are provided, inline for short secondary labels, and block for longer supporting text.'
      ),
    separator: DynamicBooleanSchema.default(false).describe(
      'Whether expanded items show a separator under the header. Use true when item boundaries need more visual clarity.'
    ),
    itemHeadingLevel: z
      .number()
      .int()
      .min(1)
      .max(6)
      .default(2)
      .describe(
        'Semantic heading level for item headers. Choose the level that fits the surrounding document outline.'
      ),
    action: ActionSchema.optional().describe(
      'Action dispatched when an item expands or collapses. The event context includes itemId and expanded.'
    ),
    weight: z.number().optional()
  })
  .strict()
  .describe(
    'Use Accordion to organize related sections that users can expand and collapse, such as FAQs, grouped settings, policy details, or progressive disclosure inside a page. Choose it when all sections belong to the same topic and users may need to compare or scan them. Do not use it for primary navigation, tabbed peer views, modal decisions, or long unrelated page content.'
  ) as z.ZodTypeAny;

const AccordionApiDefinition = {
  name: 'Accordion',
  schema: AccordionSchema
};

export const AccordionApi = AccordionApiDefinition as unknown as ComponentApi;
