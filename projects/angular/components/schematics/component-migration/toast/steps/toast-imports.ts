import * as ts from 'typescript';
import {
  findComponentImportsArray,
  findComponentMetadata,
  findNgModuleDeclarationsArray,
  findNgModuleImportsArray,
  findNgModuleMetadata,
  resolveClassDeclaration
} from '../../shared/angular-component';
import { ComponentTemplatePredicate, sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import {
  ComponentNamedImport,
  editComponentScopeImports,
  editLegacyImportTodos,
  findIdentifierReferencesOutsideImports,
  getComponentNamedImports
} from '../../shared/component-imports';
import { addNamedImports, editListElements, removeNamedImports } from '../../shared/import-edits';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const LEGACY_TOAST_IMPORTS = new Set([
  '@ng-bootstrap/ng-bootstrap/toast',
  '@ng-bootstrap/ng-bootstrap',
  '@design-factory/design-factory/toast',
  '@design-factory/design-factory'
]);
const NEW_TOAST_IMPORT = '@design-factory/angular/toast';
const NGB_TOAST = 'NgbToast';
const LEGACY_TOAST_MODULES = new Set(['NgbToastModule', 'DfToastModule']);
const LEGACY_TOAST_SYMBOLS = [NGB_TOAST, ...LEGACY_TOAST_MODULES];
const DF_TOAST = 'DfToast';
const DF_TOAST_ACTION = 'DfToastAction';

function componentUsesDfToast(templates: string[]): boolean {
  return templates.some((template) => template.includes('<df-toast') || template.includes('</df-toast>'));
}

function componentUsesDfToastAction(templates: string[]): boolean {
  return templates.some((template) => template.includes('dfToastAction'));
}

/**
 * Only legacy toasts keep the legacy toast scope. Legacy alert icons (`dfInsertAlertIcon`) are not tracked:
 * `migrate-alert` is expected to run first.
 */
function componentKeepsLegacyToastScope(templates: string[]): boolean {
  return templates.some((template) => template.includes('<ngb-toast'));
}

function getLegacyToastImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_TOAST_IMPORTS, LEGACY_TOAST_SYMBOLS);
}

function isAliasedNgbToast(legacyImport: ComponentNamedImport): boolean {
  return legacyImport.importedName === NGB_TOAST && legacyImport.localName !== NGB_TOAST;
}

function getNewImportName(legacyImport: ComponentNamedImport): string {
  return isAliasedNgbToast(legacyImport) ? `${DF_TOAST} as ${legacyImport.localName}` : DF_TOAST;
}

function getScopeName(legacyImport: ComponentNamedImport): string {
  return isAliasedNgbToast(legacyImport) ? legacyImport.localName : DF_TOAST;
}

function editNgbToastReferences(
  sourceFile: ts.SourceFile,
  legacyImports: ComponentNamedImport[],
  newImports: Set<string>
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const toastImports = new Map(
    legacyImports
      .filter((legacyImport) => legacyImport.importedName === NGB_TOAST)
      .map((legacyImport) => [legacyImport.localName, legacyImport])
  );

  for (const reference of findIdentifierReferencesOutsideImports(sourceFile, toastImports.keys())) {
    const legacyImport = toastImports.get(reference.name)!;
    const replacement = getScopeName(legacyImport);
    newImports.add(getNewImportName(legacyImport));
    if (reference.name !== replacement) {
      edits.push({ start: reference.start, end: reference.end, text: replacement });
    }
  }

  return edits;
}

export function editToastImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const legacyImports = getLegacyToastImports(context.sourceFile);
  const newImports = new Set<string>();
  const referenceEdits = editNgbToastReferences(context.sourceFile, legacyImports, newImports);
  const needsDfToast = sourceFileNeedsComponentTemplate(context, componentUsesDfToast);

  if (!needsDfToast && newImports.size === 0) {
    return editUnusedLegacyToastModules(context, legacyImports, componentKeepsLegacyToastScope);
  }

  const keepsLegacyScope = sourceFileNeedsComponentTemplate(context, componentKeepsLegacyToastScope);
  const scopeEdits = editComponentScopeImports({
    context,
    newImport: { moduleName: NEW_TOAST_IMPORT, symbolName: DF_TOAST },
    componentNeedsNewImport: componentUsesDfToast,
    componentKeepsLegacyScope: componentKeepsLegacyToastScope,
    legacyImports,
    legacyScopeImportedNames: LEGACY_TOAST_SYMBOLS,
    getReplacement: (legacyImport) => ({
      scopeName: getScopeName(legacyImport),
      importName: getNewImportName(legacyImport)
    }),
    indirectComponentImportsTodo: {
      code: 'toast.indirect-component-imports',
      message: 'Component imports use an indirect value. Add DfToast to that imports value after verifying its shape.'
    },
    addTopLevelImport: false,
    additionalNewImports: [{ symbolName: DF_TOAST_ACTION, needsImport: componentUsesDfToastAction }]
  });
  for (const newImport of scopeEdits.newImports) {
    newImports.add(newImport);
  }

  // Legacy modules can only be dropped when they are not referenced anywhere else, for example in `exports`.
  const removedNames = new Set(
    keepsLegacyScope
      ? []
      : legacyImports
          .filter(
            (legacyImport) =>
              legacyImport.importedName === NGB_TOAST ||
              findIdentifierReferencesOutsideImports(context.sourceFile, [legacyImport.localName]).length === 0
          )
          .map((legacyImport) => legacyImport.importedName)
  );

  return [
    ...scopeEdits.edits,
    ...referenceEdits,
    ...removeNamedImports(context.sourceFile, LEGACY_TOAST_IMPORTS, removedNames),
    ...addNamedImports(context.sourceFile, NEW_TOAST_IMPORT, [...newImports]),
    ...editLeftoverModuleTodos(context, removedNames)
  ];
}

interface DecoratedImportsArray {
  owner: ts.ClassDeclaration;
  importsArray: ts.ArrayLiteralExpression;
}

function getDecoratedImportsArrays(sourceFile: ts.SourceFile): DecoratedImportsArray[] {
  const arrays: DecoratedImportsArray[] = [];
  const visitNode = (node: ts.Node) => {
    if (ts.isClassDeclaration(node)) {
      const importsArray = findComponentMetadata(node)
        ? findComponentImportsArray(node)
        : findNgModuleMetadata(node)
          ? findNgModuleImportsArray(node)
          : null;
      if (importsArray) {
        arrays.push({ owner: node, importsArray });
      }
    }
    ts.forEachChild(node, visitNode);
  };
  visitNode(sourceFile);
  return arrays;
}

/** `true` when every template the class makes the legacy module available to is known and does not need it. */
function scopeNoLongerNeedsLegacyToast(
  context: ComponentMigrationSourceContext,
  owner: ts.ClassDeclaration,
  keepsLegacyScope: ComponentTemplatePredicate
): boolean {
  const isUnneeded = (templates: string[] | undefined) => !!templates && !keepsLegacyScope(templates);

  if (findComponentMetadata(owner)) {
    return isUnneeded(context.templatesByComponent.get(owner));
  }

  const metadata = findNgModuleMetadata(owner);
  const declarationsProperty = metadata?.properties.find(
    (property) => property.name?.getText(context.sourceFile) === 'declarations'
  );
  if (!declarationsProperty) {
    return true;
  }
  const declarations = findNgModuleDeclarationsArray(owner);
  return (
    !!declarations &&
    declarations.elements.every((element) => {
      const declaration = resolveClassDeclaration(context.typeChecker, element);
      if (!declaration) {
        return false;
      }
      // Directives and pipes have no template, so they cannot need the legacy toast scope.
      return !findComponentMetadata(declaration) || isUnneeded(context.projectTemplatesByComponent.get(declaration));
    })
  );
}

/**
 * Removes legacy toast modules from scopes that no longer render any toast.
 * A module is kept (with a TODO) when it is referenced outside `imports`, for example in `exports`,
 * or when one of the templates it serves is unknown.
 */
function editUnusedLegacyToastModules(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  keepsLegacyScope: ComponentTemplatePredicate
): TemplateEdit[] {
  const decoratedImportsArrays = getDecoratedImportsArrays(context.sourceFile);
  const removedNames = new Set<string>();
  const removedElements = new Map<ts.ArrayLiteralExpression, ts.Expression[]>();

  for (const legacyImport of legacyImports) {
    if (
      !LEGACY_TOAST_MODULES.has(legacyImport.importedName) ||
      findIdentifierReferencesOutsideImports(context.sourceFile, [legacyImport.localName]).length > 0
    ) {
      continue;
    }

    const usages = decoratedImportsArrays.flatMap(({ owner, importsArray }) =>
      importsArray.elements
        .filter((element) => ts.isIdentifier(element) && element.text === legacyImport.localName)
        .map((element) => ({ owner, importsArray, element }))
    );
    if (!usages.every(({ owner }) => scopeNoLongerNeedsLegacyToast(context, owner, keepsLegacyScope))) {
      continue;
    }

    removedNames.add(legacyImport.importedName);
    for (const { importsArray, element } of usages) {
      removedElements.set(importsArray, [...(removedElements.get(importsArray) ?? []), element]);
    }
  }

  return [
    ...[...removedElements].flatMap(([importsArray, elements]) =>
      editListElements(importsArray, elements, context.sourceFile)
    ),
    ...removeNamedImports(context.sourceFile, LEGACY_TOAST_IMPORTS, removedNames),
    ...editLeftoverModuleTodos(context, removedNames)
  ];
}

function editLeftoverModuleTodos(context: ComponentMigrationSourceContext, removedNames: Set<string>): TemplateEdit[] {
  return editLegacyImportTodos(
    context.sourceFile,
    LEGACY_TOAST_IMPORTS,
    (legacyImport) =>
      LEGACY_TOAST_MODULES.has(legacyImport.importedName) && !removedNames.has(legacyImport.importedName),
    {
      code: 'toast.legacy-module-import',
      message:
        'Legacy toast module import remains. Verify whether it is still needed for other legacy components or remove it after toast migration.'
    }
  );
}
