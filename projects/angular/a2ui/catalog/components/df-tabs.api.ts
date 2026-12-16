import { z } from 'zod/v3';
import { TabsApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { ComponentApi } from '@a2ui/web_core';

/**
 * DF-extended A2UI Tabs Api.
 *
 * Added optional props (backward compatible):
 * - `alignment`: `'start' | 'justified'`, mapped to the DF tabset `alignment`.
 * - `appearance`: `'basic' | 'card'`, the two Tabset flavors of the guidelines: `basic` (default) and
 *   `card` ("Within a card"), which places the tabset in a `df-card`.
 */
const DfTabsApiDefinition = {
  ...TabsApi,
  schema: TabsApi.schema.extend({
    alignment: z.enum(['start', 'justified']).optional(),
    appearance: z.enum(['basic', 'card']).optional()
  })
};

// Cast to the portable public `ComponentApi` (see `df-modal.api.ts`) to avoid TS2883.
export const DfTabsApi = DfTabsApiDefinition as unknown as ComponentApi;
