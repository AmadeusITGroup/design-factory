// Public API for @design-factory/a2ui. Foundation layer over the A2UI 1.0 renderer.
export { A2UI_SPEC_VERSION, DF_A2UI_CATALOG_ID, DF_A2UI_CATALOG_VERSION } from './catalog/catalog-constants';

export { provideDfA2UI } from './provide-df-a2ui';
export {
  DfA2uiCatalog,
  createDfA2uiCatalog,
  DF_COMPONENT_OVERRIDES,
  DF_EXTRA_COMPONENTS
} from './catalog/df-a2ui-catalog';
export { AccordionApi } from './catalog/components/df-accordion.api';
export { AlertApi } from './catalog/components/df-alert.api';
export { BadgeApi } from './catalog/components/df-badge.api';
export { TagApi } from './catalog/components/df-tag.api';
export { ToggleApi } from './catalog/components/df-toggle.api';
export { RatingApi } from './catalog/components/df-rating.api';

// Re-export the surface host components so consumers can embed an A2UI surface
// without importing @a2ui/angular directly.
export { SurfaceComponent, ComponentHostComponent } from '@a2ui/angular';
