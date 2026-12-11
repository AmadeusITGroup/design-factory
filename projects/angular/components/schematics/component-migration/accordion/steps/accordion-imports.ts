import { sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import {
  editLegacyImportTodos,
  editRemovableLegacyImports,
  editStandaloneComponentImports,
  getComponentNamedImports,
  hasIdentifierReferenceOutsideImports
} from '../../shared/component-imports';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';
import {
  ACCORDION_IMPORT_MODULE,
  componentUsesLegacyAccordion,
  LEGACY_IMPORT_MODULES,
  LEGACY_IMPORT_SYMBOLS,
  LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS,
  LEGACY_REMOVABLE_IMPORT_SYMBOLS,
  LEGACY_SCOPE_IMPORT_SYMBOLS
} from '../constants';

export function migrateAccordionSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const legacyImports = getComponentNamedImports(context.sourceFile, LEGACY_IMPORT_MODULES, LEGACY_IMPORT_SYMBOLS);
  const sourceNeedsDfAccordion = [...context.standaloneImportsByComponent.values()].some((requirements) =>
    requirements.some((requirement) => requirement.moduleName === ACCORDION_IMPORT_MODULE)
  );
  const sourceNeedsLegacyAccordion = sourceFileNeedsComponentTemplate(context, componentUsesLegacyAccordion);
  const edits = [
    ...editStandaloneComponentImports(context, ACCORDION_IMPORT_MODULE, {
      indirectComponentImportsTodo: {
        code: 'accordion.indirect-component-imports',
        message:
          'Component imports use an indirect value. Add the required DF accordion imports after verifying its shape.'
      },
      legacyImports,
      legacyScopeImportedNames: LEGACY_SCOPE_IMPORT_SYMBOLS,
      componentKeepsLegacyScope: componentUsesLegacyAccordion
    })
  ];

  if (legacyImports.length > 0) {
    edits.push(
      ...editRemovableLegacyImports(context.sourceFile, LEGACY_IMPORT_MODULES, legacyImports, (legacyImport) => {
        if (!sourceNeedsDfAccordion || sourceNeedsLegacyAccordion) {
          return false;
        }

        return LEGACY_SCOPE_IMPORT_SYMBOLS.has(legacyImport.importedName);
      })
    );

    edits.push(
      ...editLegacyImportTodos(
        context.sourceFile,
        LEGACY_IMPORT_MODULES,
        (legacyImport) =>
          (!sourceNeedsDfAccordion || sourceNeedsLegacyAccordion) &&
          LEGACY_REMOVABLE_IMPORT_SYMBOLS.has(legacyImport.importedName),
        {
          code: 'accordion.legacy-import',
          message:
            'Legacy accordion import remains for second-pass verification. Remove it after confirming no legacy accordion APIs need it.'
        }
      ),
      ...editLegacyImportTodos(
        context.sourceFile,
        LEGACY_IMPORT_MODULES,
        (legacyImport) =>
          LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS.has(legacyImport.importedName) &&
          hasIdentifierReferenceOutsideImports(context.sourceFile, legacyImport.localName),
        {
          code: 'accordion.programmatic-import',
          marker: 'human',
          message:
            'This file still imports legacy ng-bootstrap accordion TypeScript APIs. Review programmatic usage manually because the new API returns promises.'
        }
      )
    );
  }

  return edits;
}
