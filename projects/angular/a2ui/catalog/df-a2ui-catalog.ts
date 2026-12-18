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
import { DfCheckBoxComponent, DfCheckBoxApi } from './components/df-checkbox.component';
import { DfChoicePickerComponent, DfChoicePickerApi } from './components/df-choice-picker.component';
import { DfSliderComponent, DfSliderApi } from './components/df-slider.component';
import { DfTextFieldComponent, DfTextFieldApi } from './components/df-text-field.component';
import { ToggleApi } from './components/df-toggle.api';
import { DfToggleComponent } from './components/df-toggle.component';
import { DF_A2UI_CATALOG_ID } from './catalog-constants';

// Design Factory component overrides for the A2UI 1.0 basic catalog. Each entry maps a
// camelCase type key to a DF component implementation. `createComponentImplementation`
// carries the PascalCase name of its Api, which is how agent surfaces resolve components.
export const DF_COMPONENT_OVERRIDES: Partial<Record<string, AngularComponentImplementation>> = {
  divider: createComponentImplementation(DividerApi, DfDividerComponent),
  card: createComponentImplementation(DfCardApi, DfCardComponent),
  // checkBox, choicePicker, slider and textField use DF-extended Apis (DfCheckBoxApi, ...) that
  // add optional props on top of the upstream schema; see those files.
  checkBox: createComponentImplementation(DfCheckBoxApi, DfCheckBoxComponent),
  choicePicker: createComponentImplementation(DfChoicePickerApi, DfChoicePickerComponent),
  slider: createComponentImplementation(DfSliderApi, DfSliderComponent),
  textField: createComponentImplementation(DfTextFieldApi, DfTextFieldComponent)
};

export const DF_EXTRA_COMPONENTS: readonly AngularComponentImplementation[] = [
  createComponentImplementation(AccordionApi, DfAccordionComponent),
  createComponentImplementation(AlertApi, DfAlertComponent),
  createComponentImplementation(ToggleApi, DfToggleComponent)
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
