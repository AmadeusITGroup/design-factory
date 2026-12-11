import { z } from 'zod/v3';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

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
// Widen to ZodTypeAny to avoid the TS2589 (excessively deep) error when the upstream
// literal type is composed here.
// Marked as a child reference, so the binder resolves each slot to a Child node.
const childRef = (description: string) =>
  common.ChildSchema.describe(`REF:#/$defs/Child|${description}`) as unknown as z.ZodTypeAny;
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;

const CardSchema = z
  .object({
    media: childRef('The ID of the component rendered as the card media.').optional(),
    title: DynamicStringSchema.optional(),
    subtitle: DynamicStringSchema.optional(),
    child: childRef('The ID of the component rendered inside the card body.'),
    caption: childRef('The ID of the component rendered as caption text inside the body.').optional(),
    actions: childRef('The ID of the component rendered in the card actions area.').optional(),
    weight: z.number().optional()
  })
  .strict() as z.ZodTypeAny;

const DfCardApiDefinition = {
  name: 'Card',
  schema: CardSchema
};

export const DfCardApi = DfCardApiDefinition as unknown as ComponentApi;
