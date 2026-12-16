import { z } from 'zod/v3';
import { ButtonApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { ComponentApi } from '@a2ui/web_core';

/**
 * DF-extended A2UI Button Api.
 *
 * Added optional prop (backward compatible):
 * - `status`: `'danger'`, mapped to the DF button `danger` variant, for destructive actions
 *   (Button guidelines). Omit it for the baseline behaviour.
 */
const DfButtonApiDefinition = {
  ...ButtonApi,
  schema: ButtonApi.schema.extend({
    status: z.enum(['danger']).optional()
  })
};

// Cast to the portable public `ComponentApi` (see `df-modal.api.ts`) to avoid TS2883.
export const DfButtonApi = DfButtonApiDefinition as unknown as ComponentApi;
