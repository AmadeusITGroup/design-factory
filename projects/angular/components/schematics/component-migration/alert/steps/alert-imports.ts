import * as ts from 'typescript';
import { addNamedImports, removeNamedImports } from '../../shared/import-edits';
import { sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import {
  ComponentNamedImport,
  editComponentScopeImports,
  findIdentifierReferencesOutsideImports,
  getComponentNamedImports
} from '../../shared/component-imports';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const LEGACY_ALERT_IMPORTS = new Set(['@ng-bootstrap/ng-bootstrap/alert', '@ng-bootstrap/ng-bootstrap']);
const NEW_ALERT_IMPORT = '@design-factory/angular/alert';
const NGB_ALERT = 'NgbAlert';
const NGB_ALERT_MODULE = 'NgbAlertModule';
const DF_ALERT = 'DfAlert';

function componentUsesDfAlert(templates: string[]): boolean {
  return templates.some((template) => template.includes('<df-alert') || template.includes('</df-alert>'));
}

export function sourceFileNeedsDfAlert(context: ComponentMigrationSourceContext): boolean {
  return sourceFileNeedsComponentTemplate(context, componentUsesDfAlert);
}

function getLegacyAlertImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_ALERT_IMPORTS, [NGB_ALERT, NGB_ALERT_MODULE]);
}

function getNewImportName(legacyImport: ComponentNamedImport): string {
  return legacyImport.importedName === NGB_ALERT && legacyImport.localName !== NGB_ALERT
    ? `${DF_ALERT} as ${legacyImport.localName}`
    : DF_ALERT;
}

function getScopeName(legacyImport: ComponentNamedImport): string {
  return legacyImport.importedName === NGB_ALERT && legacyImport.localName !== NGB_ALERT
    ? legacyImport.localName
    : DF_ALERT;
}

function editNgbAlertReferences(
  sourceFile: ts.SourceFile,
  legacyImports: ComponentNamedImport[],
  newImports: Set<string>
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const alertImports = legacyImports.filter((legacyImport) => legacyImport.importedName === NGB_ALERT);
  const alertImportsByLocalName = new Map(alertImports.map((legacyImport) => [legacyImport.localName, legacyImport]));

  for (const reference of findIdentifierReferencesOutsideImports(sourceFile, alertImportsByLocalName.keys())) {
    const legacyImport = alertImportsByLocalName.get(reference.name)!;
    const replacement = getScopeName(legacyImport);
    newImports.add(getNewImportName(legacyImport));
    if (reference.name !== replacement) {
      edits.push({ start: reference.start, end: reference.end, text: replacement });
    }
  }

  return edits;
}

export function editAlertImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const newImports = new Set<string>();
  const legacyImports = getLegacyAlertImports(context.sourceFile);
  const programmaticReferenceEdits = editNgbAlertReferences(context.sourceFile, legacyImports, newImports);

  if (!sourceFileNeedsDfAlert(context) && newImports.size === 0) {
    return [];
  }

  const scopeEdits = editComponentScopeImports({
    context,
    newImport: { moduleName: NEW_ALERT_IMPORT, symbolName: DF_ALERT },
    componentNeedsNewImport: componentUsesDfAlert,
    legacyImports,
    legacyScopeImportedNames: [NGB_ALERT, NGB_ALERT_MODULE],
    getReplacement: (legacyImport) => ({
      scopeName: getScopeName(legacyImport),
      importName: getNewImportName(legacyImport)
    }),
    indirectComponentImportsTodo: {
      code: 'alert.indirect-component-imports',
      message: 'Component imports use an indirect value. Add DfAlert to that imports value after verifying its shape.'
    },
    addTopLevelImport: false
  });
  for (const newImport of scopeEdits.newImports) {
    newImports.add(newImport);
  }

  const edits = [
    ...scopeEdits.edits,
    ...programmaticReferenceEdits,
    ...removeNamedImports(context.sourceFile, LEGACY_ALERT_IMPORTS, [NGB_ALERT, NGB_ALERT_MODULE])
  ];

  return [...edits, ...addNamedImports(context.sourceFile, NEW_ALERT_IMPORT, [...newImports])];
}
