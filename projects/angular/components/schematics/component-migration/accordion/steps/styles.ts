import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_ACCORDION_CLASSES = new Set([
  'accordion',
  'accordion-item',
  'accordion-header',
  'accordion-button',
  'accordion-collapse',
  'accordion-body',
  'accordion-flush',
  'df-accordion-reverse',
  'df-accordion-withsep',
  'df-accordion-sm',
  'df-accordion-lg',
  'df-withsubtitle',
  'df-subtitle',
  'df-accordion-number',
  'df-accordion-radio'
]);

const LEGACY_ACCORDION_ATTRIBUTES = new Set([
  'ngbAccordion',
  'ngbAccordionItem',
  'ngbAccordionHeader',
  'ngbAccordionButton',
  'ngbAccordionToggle',
  'ngbAccordionCollapse',
  'ngbAccordionBody',
  'ngbPanelContent'
]);

const LEGACY_ACCORDION_ELEMENTS = new Set(['ngb-accordion', 'ngb-panel']);

export function migrateAccordionStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'accordion',
    classes: LEGACY_ACCORDION_CLASSES,
    attributes: LEGACY_ACCORDION_ATTRIBUTES,
    elements: LEGACY_ACCORDION_ELEMENTS
  });
}
