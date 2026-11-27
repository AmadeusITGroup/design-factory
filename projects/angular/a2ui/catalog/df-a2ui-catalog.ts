import type { AngularComponentImplementation, BasicCatalogOptions } from '@a2ui/angular';
import { BasicCatalogBase, createComponentImplementation } from '@a2ui/angular';
import { DividerApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DfDividerComponent } from './components/df-divider.component';
import { DfCardApi } from './components/df-card.api';
import { DfCardComponent } from './components/df-card.component';
import { AccordionApi } from './components/df-accordion.api';
import { DfAccordionComponent } from './components/df-accordion.component';
import { AlertApi } from './components/df-alert.api';
import { DfAlertComponent } from './components/df-alert.component';
import { BadgeApi } from './components/df-badge.api';
import { DfBadgeComponent } from './components/df-badge.component';
import { TagApi } from './components/df-tag.api';
import { DfTagComponent } from './components/df-tag.component';
import { ToggleApi } from './components/df-toggle.api';
import { DfToggleComponent } from './components/df-toggle.component';
import { RatingApi } from './components/df-rating.api';
import { DfRatingComponent } from './components/df-rating.component';
import { DF_A2UI_CATALOG_ID } from './catalog-constants';

// DF components that OVERRIDE an upstream basic-catalog component (same name, DF renderer).
export const DF_COMPONENT_OVERRIDES: Partial<Record<string, AngularComponentImplementation>> = {
  divider: createComponentImplementation(DividerApi, DfDividerComponent),
  card: createComponentImplementation(DfCardApi, DfCardComponent)
};

export const DF_EXTRA_COMPONENTS: readonly AngularComponentImplementation[] = [
  createComponentImplementation(AccordionApi, DfAccordionComponent),
  createComponentImplementation(AlertApi, DfAlertComponent),
  createComponentImplementation(BadgeApi, DfBadgeComponent),
  createComponentImplementation(TagApi, DfTagComponent),
  createComponentImplementation(ToggleApi, DfToggleComponent),
  createComponentImplementation(RatingApi, DfRatingComponent)
];

// The Design Factory A2UI catalog. Extends the upstream basic catalog and layers the DF
// component overrides on top, so agent surfaces render through Design Factory components
// as they are wrapped.
export class DfA2uiCatalog extends BasicCatalogBase {
  constructor(options: BasicCatalogOptions = {}) {
    super({
      id: DF_A2UI_CATALOG_ID,
      ...options,
      components: { ...DF_COMPONENT_OVERRIDES, ...(options.components ?? {}) },
      extraComponents: [...DF_EXTRA_COMPONENTS, ...(options.extraComponents ?? [])]
    });
  }
}

export function createDfA2uiCatalog(options?: BasicCatalogOptions): DfA2uiCatalog {
  // The constructor already defaults the id to DF_A2UI_CATALOG_ID.
  return new DfA2uiCatalog(options);
}
