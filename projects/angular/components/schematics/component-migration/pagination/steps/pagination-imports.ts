import * as ts from 'typescript';
import { editStandaloneComponentImports, getComponentNamedImports } from '../../shared/component-imports';
import { removeNamedImports } from '../../shared/import-edits';
import { applyTemplateEdits, findTemplateElements, TemplateEdit } from '../../shared/template-edits';
import { editSourceTodo, MigrationTodo } from '../../shared/todo-comments';
import { ComponentMigrationSourceContext } from '../../shared/types';
import { editPaginationProgrammaticApi } from './programmatic-api';

const LEGACY_MODULES = new Set(['@ng-bootstrap/ng-bootstrap', '@ng-bootstrap/ng-bootstrap/pagination']);
const NEW_MODULE = '@design-factory/angular/pagination';
const INDIRECT_IMPORTS_TODO: MigrationTodo = {
  code: 'pagination.review',
  message:
    'Component imports use an indirect value. Add the required DfPagination/DfPaginationInput imports after verifying the expression.'
};
const LEGACY_SYMBOLS = [
  'NgbPagination',
  'NgbPaginationModule',
  'NgbPaginationPages',
  'NgbPaginationNumber',
  'NgbPaginationPrevious',
  'NgbPaginationNext',
  'NgbPaginationFirst',
  'NgbPaginationLast',
  'NgbPaginationEllipsis'
];

function usesLegacyPagination(templates: string[]): boolean {
  return templates.some(
    (template) =>
      template.includes('ngb-pagination') &&
      findTemplateElements(template, (element) => element.name === 'ngb-pagination').length > 0
  );
}

export function editPaginationImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const memberEdits: TemplateEdit[] = [];
  for (const [component, members] of context.componentMembersByComponent ?? []) {
    if (component.getSourceFile() !== context.sourceFile || members.length === 0) {
      continue;
    }
    const offset = component.getEnd() - 1;
    memberEdits.push({
      start: offset,
      end: offset,
      text: `\n  ${members.map((member) => member.declaration).join('\n\n  ')}\n`
    });
  }
  const legacyImports = getComponentNamedImports(context.sourceFile, LEGACY_MODULES, LEGACY_SYMBOLS);
  if (legacyImports.length === 0) {
    return [
      ...memberEdits,
      ...editStandaloneComponentImports(context, NEW_MODULE, {
        indirectComponentImportsTodo: INDIRECT_IMPORTS_TODO
      })
    ];
  }
  const programmatic = editPaginationProgrammaticApi(context);
  const edits: TemplateEdit[] = [...memberEdits, ...programmatic.edits];
  if (programmatic.hasReferences) {
    const todo = editSourceTodo(context.sourceFile, context.sourceFile, {
      code: 'pagination.programmatic-api',
      message: programmatic.hasUnmigratedReferences
        ? 'Some NgbPagination references remain for preserved or ambiguous templates, shared values, or exports. Review query targets and direct input-signal access.'
        : 'Pagination queries/types were migrated to the matching DF variant, and resolved selectPage calls were renamed to select. Review remaining instance API usage, direct input-signal access, and synchronous event ordering.'
    });
    if (todo) {
      edits.push(todo);
    }
  }
  edits.push(
    ...editStandaloneComponentImports(context, NEW_MODULE, {
      legacyImports,
      legacyScopeImportedNames: LEGACY_SYMBOLS,
      componentKeepsLegacyScope: usesLegacyPagination,
      additionalTopLevelImports: programmatic.imports,
      indirectComponentImportsTodo: INDIRECT_IMPORTS_TODO
    })
  );

  // Inspect the edited scopes before removing imports: shared arrays and skipped templates may still need them.
  const editedSource = ts.createSourceFile(
    context.sourceFile.fileName,
    applyTemplateEdits(context.sourceFile.text, edits),
    ts.ScriptTarget.Latest,
    true
  );
  const options: ts.CompilerOptions = { noLib: true, noResolve: true };
  const checker = ts
    .createProgram({
      rootNames: [editedSource.fileName],
      options,
      host: {
        ...ts.createCompilerHost(options),
        getSourceFile: (fileName) => (fileName === editedSource.fileName ? editedSource : undefined)
      }
    })
    .getTypeChecker();
  const usedNames = new Set<string>();
  function visit(node: ts.Node) {
    if (ts.isImportDeclaration(node)) {
      return;
    }
    if (ts.isIdentifier(node)) {
      const symbol = ts.isExportSpecifier(node.parent)
        ? checker.getExportSpecifierLocalTargetSymbol(node.parent)
        : checker.getSymbolAtLocation(node);
      for (const declaration of symbol?.declarations ?? []) {
        if (ts.isImportSpecifier(declaration)) {
          usedNames.add(declaration.name.text);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(editedSource);
  const removable = LEGACY_SYMBOLS.filter(
    (symbolName) =>
      legacyImports.some((legacyImport) => legacyImport.importedName === symbolName) &&
      legacyImports
        .filter((legacyImport) => legacyImport.importedName === symbolName)
        .every((legacyImport) => !usedNames.has(legacyImport.localName))
  );
  return [...edits, ...removeNamedImports(context.sourceFile, LEGACY_MODULES, removable)];
}
