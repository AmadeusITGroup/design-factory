import { findTemplateElements, hasAttributeOrInput } from '../shared/template-edits';
import { ComponentMigrationDefinition } from '../shared/types';

// One count-only definition for each legacy library, so the slider scan can report them separately.
export const ngxSliderUsages: ComponentMigrationDefinition = {
  id: 'ngx-slider',
  countLegacyTemplateUsages: (template) =>
    findTemplateElements(template, (element) => element.name === 'ngx-slider').length
};

export const agnosSliderUsages: ComponentMigrationDefinition = {
  id: 'agnos-slider',
  countLegacyTemplateUsages: (template) =>
    findTemplateElements(template, (element) => hasAttributeOrInput(element, 'auSlider')).length
};

// The slider migration has no deterministic pass: it only counts usages, and the AI handoff does the rest.
export const sliderMigration: ComponentMigrationDefinition = {
  id: 'slider',
  countLegacyTemplateUsages: (template) =>
    ngxSliderUsages.countLegacyTemplateUsages(template) + agnosSliderUsages.countLegacyTemplateUsages(template)
};
