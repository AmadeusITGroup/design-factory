import * as ts from 'typescript';
import {
  findComponentMetadata,
  findDecoratorImportsArrays,
  findNgModuleDeclarationsArray,
  getNgModuleClasses,
  resolveClassDeclaration
} from '../../shared/angular-component';
import { sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import {
  ComponentNamedImport,
  editLegacyImportTodos,
  editRemovableLegacyImports,
  editStandaloneComponentImports,
  findIdentifierReferencesOutsideImports,
  getComponentNamedImports,
  hasIdentifierReferenceOutsideImports
} from '../../shared/component-imports';
import { editListElements } from '../../shared/import-edits';
import { TemplateEdit } from '../../shared/template-edits';
import { editSourceTodo } from '../../shared/todo-comments';
import { ComponentMigrationSourceContext } from '../../shared/types';
import {
  componentUsesDfTabset,
  componentUsesLegacyTabset,
  LEGACY_IMPORT_MODULES,
  LEGACY_IMPORT_SYMBOLS,
  LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS,
  LEGACY_REMOVABLE_IMPORT_SYMBOLS,
  LEGACY_SCOPE_IMPORT_SYMBOLS,
  TABSET_IMPORT_MODULE
} from '../constants';

const PROGRAMMATIC_API_TODO = {
  code: 'tabset.programmatic-api',
  message:
    "This code uses legacy NgbNav TypeScript APIs. Replace NgbNav.select() with an update of the bound selected model, NgbNavChangeEvent with canSelect/selectedChange, and NgbNav or NgbNavItem queries with DfTabSet or DfTab. Template references exporting ngbNav are kept on the new tabset when they are used, so queries by name such as viewChild('nav') return a DfTabSet."
};

export function migrateTabsetSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const legacyImports = getComponentNamedImports(context.sourceFile, LEGACY_IMPORT_MODULES, LEGACY_IMPORT_SYMBOLS);
  const sourceNeedsDfTabset = sourceFileNeedsComponentTemplate(context, componentUsesDfTabset);
  const sourceNeedsLegacyTabset = sourceFileNeedsComponentTemplate(context, componentUsesLegacyTabset);
  const edits = editStandaloneComponentImports(context, TABSET_IMPORT_MODULE, {
    indirectComponentImportsTodo: {
      code: 'tabset.indirect-component-imports',
      message: 'Component imports use an indirect value. Add the required DF tabset imports after verifying its shape.'
    },
    legacyImports,
    legacyScopeImportedNames: LEGACY_SCOPE_IMPORT_SYMBOLS,
    componentKeepsLegacyScope: componentUsesLegacyTabset
  });

  if (legacyImports.length === 0) {
    return edits;
  }

  const keepsLegacyScope = !sourceNeedsDfTabset || sourceNeedsLegacyTabset;
  const unusedLegacyImports =
    !sourceNeedsDfTabset && !sourceNeedsLegacyTabset && allComponentTemplatesResolved(context)
      ? legacyImports.filter(
          (legacyImport) =>
            LEGACY_SCOPE_IMPORT_SYMBOLS.has(legacyImport.importedName) &&
            !hasIdentifierReferenceOutsideImports(context.sourceFile, legacyImport.localName)
        )
      : [];
  const unusedLocalNames = new Set(unusedLegacyImports.map((legacyImport) => legacyImport.localName));

  edits.push(
    ...editUnusedDecoratorImports(context.sourceFile, unusedLocalNames),
    ...editRemovableLegacyImports(
      context.sourceFile,
      LEGACY_IMPORT_MODULES,
      legacyImports,
      (legacyImport) =>
        unusedLocalNames.has(legacyImport.localName) ||
        (!keepsLegacyScope && LEGACY_SCOPE_IMPORT_SYMBOLS.has(legacyImport.importedName))
    ),
    ...editLegacyImportTodos(
      context.sourceFile,
      LEGACY_IMPORT_MODULES,
      (legacyImport) =>
        keepsLegacyScope &&
        !unusedLocalNames.has(legacyImport.localName) &&
        LEGACY_REMOVABLE_IMPORT_SYMBOLS.has(legacyImport.importedName),
      {
        code: 'tabset.legacy-import',
        message:
          'Legacy nav import remains for second-pass verification. Remove it after confirming no legacy ngbNav APIs need it.'
      }
    ),
    ...editProgrammaticApiTodos(context.sourceFile, legacyImports)
  );

  return edits;
}

// Components whose template could not be read look nav-free, so legacy imports are only removed when all are known.
function allComponentTemplatesResolved(context: ComponentMigrationSourceContext): boolean {
  const fileComponents = context.sourceFile.statements.filter(
    (statement): statement is ts.ClassDeclaration =>
      ts.isClassDeclaration(statement) && !!findComponentMetadata(statement)
  );
  const declaredComponentsResolved = getNgModuleClasses(context.sourceFile).every((moduleClass) =>
    (findNgModuleDeclarationsArray(moduleClass)?.elements ?? []).every((element) => {
      const declaration = resolveClassDeclaration(context.typeChecker, element);
      return (
        !!declaration && (!findComponentMetadata(declaration) || context.projectTemplatesByComponent.has(declaration))
      );
    })
  );

  return declaredComponentsResolved && fileComponents.every((component) => context.templatesByComponent.has(component));
}

function editUnusedDecoratorImports(sourceFile: ts.SourceFile, localNames: Set<string>): TemplateEdit[] {
  return findDecoratorImportsArrays(sourceFile).flatMap((importsArray) =>
    editListElements(
      importsArray,
      importsArray.elements.filter((element) => ts.isIdentifier(element) && localNames.has(element.text)),
      sourceFile
    )
  );
}

function editProgrammaticApiTodos(sourceFile: ts.SourceFile, legacyImports: ComponentNamedImport[]): TemplateEdit[] {
  const localNames = legacyImports
    .filter((legacyImport) => LEGACY_PROGRAMMATIC_IMPORT_SYMBOLS.has(legacyImport.importedName))
    .map((legacyImport) => legacyImport.localName);
  const anchors = new Set(
    findIdentifierReferencesOutsideImports(sourceFile, localNames).map((reference) =>
      findTodoAnchor(sourceFile, reference.start)
    )
  );

  return [...anchors].flatMap((anchor) => editSourceTodo(sourceFile, anchor, PROGRAMMATIC_API_TODO) ?? []);
}

function findTodoAnchor(sourceFile: ts.SourceFile, position: number): ts.Node {
  let anchor: ts.Node = sourceFile;

  const visit = (node: ts.Node, parent: ts.Node) => {
    if (position < node.getStart(sourceFile) || position >= node.getEnd()) {
      return;
    }
    if (
      ts.isClassElement(node) ||
      (ts.isStatement(node) && (ts.isBlock(parent) || ts.isSourceFile(parent) || ts.isModuleBlock(parent)))
    ) {
      anchor = node;
    }
    ts.forEachChild(node, (child) => visit(child, node));
  };
  ts.forEachChild(sourceFile, (child) => visit(child, sourceFile));

  return anchor;
}
