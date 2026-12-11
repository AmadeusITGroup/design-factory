export const TABSET_IMPORT_MODULE = '@design-factory/angular/tabset';

export const LEGACY_IMPORT_MODULES = new Set(['@ng-bootstrap/ng-bootstrap/nav', '@ng-bootstrap/ng-bootstrap']);
export const LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS = new Set([
  'NgbNav',
  'NgbNavItem',
  'NgbNavOutlet',
  'NgbNavChangeEvent',
  'NgbNavContentContext'
]);
export const LEGACY_REMOVABLE_IMPORT_SYMBOLS = new Set([
  'NgbNavModule',
  'NgbNavLink',
  'NgbNavLinkButton',
  'NgbNavLinkBase',
  'NgbNavContent',
  'NgbNavPane',
  'NgbNavItemRole'
]);
export const LEGACY_SCOPE_IMPORT_SYMBOLS = new Set([
  ...LEGACY_REMOVABLE_IMPORT_SYMBOLS,
  'NgbNav',
  'NgbNavItem',
  'NgbNavOutlet'
]);
export const LEGACY_IMPORT_SYMBOLS = new Set([
  ...LEGACY_SCOPE_IMPORT_SYMBOLS,
  ...LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS,
  'NgbNavConfig'
]);

export function componentUsesLegacyTabset(templates: string[]): boolean {
  return templates.some((template) =>
    /(^|[\s<])(?:\[)?ngbNav(?:Item|Link|Content|Outlet)?(?:\]|=|\s|>)/.test(template.replace(/<!--[\s\S]*?-->/g, ''))
  );
}

export function componentUsesDfTabset(templates: string[]): boolean {
  return templates.some((template) => /<df-tabset(?:-nav)?[\s>/]/.test(template));
}
