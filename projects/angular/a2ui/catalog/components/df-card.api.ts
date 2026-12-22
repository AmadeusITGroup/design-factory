import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import { childRef, DynamicStringSchema } from './df-shared-schemas';

/**
 * Design Factory extension of the A2UI Card (A2UI 1.0) API.
 *
 * The upstream A2UI Card exposes a single `child` content slot. The Design Factory
 * `df-card` component has a richer anatomy, so this API adds optional presentational
 * slots: `title` / `subtitle` (dynamic text, -> `df-card-header` / `df-card-subtitle`)
 * and `media` / `caption` / `actions` (A2UI child component ids, -> `dfCardMedia` /
 * `df-card-caption` / `df-card-actions`). `child` continues to drive `df-card-body`.
 *
 * `title` / `subtitle` are dynamic so a templated List can bind a different value per row.
 * It stays backward compatible: a Card authored with only `child` is valid.
 */

const CardSchema = z
  .object({
    media: childRef(
      'Optional component id rendered as the card media, flush with the card edges above the header. Use for a leading image or visual.'
    ).optional(),
    title: DynamicStringSchema.optional().describe(
      'Optional card heading shown in the card header. Provide a short phrase that names what the card contains. Omit it for a card with no header.'
    ),
    subtitle: DynamicStringSchema.optional().describe(
      'Optional supporting heading text shown under the title. Use only when the title needs brief secondary context, and only alongside a title.'
    ),
    child: childRef("Required component id rendered inside the card body. Use it for the card's main content."),
    caption: childRef(
      'Optional component id rendered as supporting caption text inside the body, after the main content. Use for secondary notes.'
    ).optional(),
    actions: childRef(
      "Optional component id rendered in the card actions area below the body. Use for links or buttons that act on the card's content."
    ).optional(),
    weight: z.number().optional()
  })
  .strict()
  .describe(
    'Use Card to group related content into a single surface with its own heading and body, such as a summary, a detail panel, or an item in a collection. Choose it when the content reads as one self-contained unit. Do not use it for page level banners, inline alerts, or as a layout primitive; use Row, Column, or List for arrangement.'
  ) as z.ZodTypeAny;

const DfCardApiDefinition = {
  name: 'Card',
  schema: CardSchema
};

export const DfCardApi = DfCardApiDefinition as unknown as ComponentApi;
