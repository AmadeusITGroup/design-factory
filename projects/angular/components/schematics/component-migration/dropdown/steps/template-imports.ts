import { StandaloneImportRequirement } from '../../shared/types';

const DROPDOWN_IMPORT_MODULE = '@design-factory/angular/dropdown';

export const DROPDOWN_IMPORTS = {
  dropdown: { moduleName: DROPDOWN_IMPORT_MODULE, symbolName: 'DfDropdown' },
  toggle: { moduleName: DROPDOWN_IMPORT_MODULE, symbolName: 'DfDropdownToggle' },
  itemButton: { moduleName: DROPDOWN_IMPORT_MODULE, symbolName: 'DfDropdownItemButton' },
  itemLink: { moduleName: DROPDOWN_IMPORT_MODULE, symbolName: 'DfDropdownItemLink' }
} satisfies Record<string, StandaloneImportRequirement>;
