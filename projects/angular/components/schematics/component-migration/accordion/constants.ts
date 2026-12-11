import { StandaloneImportRequirement } from '../shared/types';

export const ACCORDION_IMPORT_MODULE = '@design-factory/angular/accordion';
export const ACCORDION_IMPORTS: StandaloneImportRequirement[] = [
  { moduleName: ACCORDION_IMPORT_MODULE, symbolName: 'DfAccordion' },
  { moduleName: ACCORDION_IMPORT_MODULE, symbolName: 'DfAccordionItem' },
  { moduleName: ACCORDION_IMPORT_MODULE, symbolName: 'DfAccordionItemBody' },
  { moduleName: ACCORDION_IMPORT_MODULE, symbolName: 'DfAccordionItemTitle' }
];

export const LEGACY_IMPORT_MODULES = new Set(['@ng-bootstrap/ng-bootstrap/accordion', '@ng-bootstrap/ng-bootstrap']);
export const LEGACY_IMPORT_SYMBOLS = new Set([
  'NgbAccordionModule',
  'NgbAccordionDirective',
  'NgbAccordionItem',
  'NgbAccordionHeader',
  'NgbAccordionButton',
  'NgbAccordionBody',
  'NgbAccordionCollapse',
  'NgbAccordionToggle',
  'NgbAccordionConfig'
]);
export const LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS = new Set(['NgbAccordionDirective', 'NgbAccordionItem']);
export const LEGACY_REMOVABLE_IMPORT_SYMBOLS = new Set([
  'NgbAccordionModule',
  'NgbAccordionHeader',
  'NgbAccordionButton',
  'NgbAccordionBody',
  'NgbAccordionCollapse',
  'NgbAccordionToggle'
]);
export const LEGACY_SCOPE_IMPORT_SYMBOLS = new Set([
  ...LEGACY_REMOVABLE_IMPORT_SYMBOLS,
  ...LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS
]);

export const LEGACY_HOST_CLASSES = new Set([
  'df-accordion-sm',
  'df-accordion-lg',
  'df-accordion-withsep',
  'df-accordion-reverse',
  'df-withsubtitle'
]);

export function componentUsesLegacyAccordion(templates: string[]): boolean {
  return templates.some((template) =>
    /(^|[\s<])(?:\[)?ngbAccordion(?:Item|Header|Button|Collapse|Body|Toggle)?(?:\]|=|\s|>)/.test(
      template.replace(/<!--[\s\S]*?-->/g, '')
    )
  );
}
