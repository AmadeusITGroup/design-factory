import { z } from 'zod/v3';
import { ModalApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { ComponentApi } from '@a2ui/web_core';
import * as common from '@a2ui/web_core/v1_0';

/**
 * Design Factory extension of the A2UI Modal (A2UI 1.0) API.
 *
 * The upstream `ModalApi` describes the baseline contract (`trigger`, `content`). The DF modal
 * exposes more, so this extends the baseline schema with OPTIONAL, ADDITIVE, BACKWARD-COMPATIBLE
 * props, exactly as the Card override gained title/subtitle/media. The upstream `trigger` and
 * `content` entries are kept, so the binder still resolves them to Child references.
 */

// Widen to ZodTypeAny to avoid the TS2589 (excessively deep) error when the upstream literal types
// are composed here.
const DynamicStringSchema = common.DynamicStringSchema as unknown as z.ZodTypeAny;
// Marked as a child reference, so the binder resolves the slot to a Child node (as the Card slots do).
const childRef = (description: string) =>
  common.ChildSchema.describe(`REF:#/$defs/Child|${description}`) as unknown as z.ZodTypeAny;

/**
 * DF-extended A2UI Modal Api.
 *
 * Added props:
 * - `title` (required): a dynamic string rendered in `<df-modal-header>`, the modal heading that also names the dialog.
 *   Required because the Modal guidelines always include the header; the component is not released yet.
 * - `actions` (optional): a child rendered in the DF modal footer (`<df-modal-actions>`), typically a Row of Buttons.
 * - `modalType`: `'default' | 'info' | 'warning' | 'error'`, mapped to the DF modal `type`.
 * - `width`: `'sm' | 'md' | 'lg' | 'xl'`, mapped to the DF modal `width` preset.
 */
const DfModalApiDefinition = {
  ...ModalApi,
  schema: ModalApi.schema.extend({
    title: DynamicStringSchema,
    actions: childRef('The ID of the component rendered in the modal footer actions area.').optional(),
    modalType: z.enum(['default', 'info', 'warning', 'error']).optional(),
    width: z.enum(['sm', 'md', 'lg', 'xl']).optional()
  })
};

// Cast to the portable public `ComponentApi` so the emitted `.d.ts` does not need to name the
// internal Zod generics (TS2883), exactly as the Card override does. Renderers read props by string
// key, so the cast loses no runtime shape.
export const DfModalApi = DfModalApiDefinition as unknown as ComponentApi;
