import * as ts from 'typescript';
import { findNgModuleExportsArray, findNgModuleImportsArray, getNgModuleClasses } from '../../shared/angular-component';
import {
  ComponentNamedImport,
  editStandaloneComponentImportsForModules,
  editLegacyImportTodos,
  getComponentNamedImports
} from '../../shared/component-imports';
import { editSourceTodo, MigrationTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { addNamedImports, editArrayIdentifierImports, removeNamedImports } from '../../shared/import-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';
import { getLegacyPopoverImport, isPopoverQueryLocator, LEGACY_POPOVER_MODULES } from './popover-query';

const NEW_POPOVER_IMPORT = '@design-factory/angular/popover';
const NEW_TOOLTIP_IMPORT = '@design-factory/angular/tooltip';
const LEGACY_POPOVER_SYMBOLS = new Set(['NgbPopover', 'NgbPopoverModule']);
const LEGACY_IMPORT_TODO: MigrationTodo = {
  code: 'popover.legacy-import',
  message:
    'Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.'
};
const PROGRAMMATIC_API_TODO: MigrationTodo = {
  code: 'popover.programmatic-api',
  message: 'This NgbPopover reference was not retyped to DfPopover. Migrate it manually.'
};
const OPEN_CONTEXT_TODO: MigrationTodo = {
  code: 'popover.open-context',
  message: 'DfPopover.open() does not accept a context argument. Migrate this call and its template manually.'
};
const LEGACY_EXPORT_TODO: MigrationTodo = {
  code: 'popover.legacy-import',
  message:
    'NgbPopover export was replaced by DfPopover. Modules importing this one may also need DfPopoverAnchor, DfPopoverBody, DfPopoverHeader or DfTooltip.'
};

function getLegacyPopoverImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_POPOVER_MODULES, LEGACY_POPOVER_SYMBOLS);
}

const SUPPORTED_MEMBERS = new Set(['open', 'close', 'toggle', 'isOpen']);

function componentUsesLegacyPopover(templates: string[]): boolean {
  return templates.some((template) =>
    /(^|[\s<])(?:\[)?ngbPopover(?:\]|=|\s|>)/.test(template.replace(/<!--[\s\S]*?-->/g, ''))
  );
}

function isTypePosition(node: ts.Identifier): boolean {
  const parent = node.parent;
  return (
    (ts.isTypeReferenceNode(parent) &&
      (parent.typeName === node || (ts.isQualifiedName(parent.typeName) && parent.typeName.right === node))) ||
    (ts.isQualifiedName(parent) &&
      parent.right === node &&
      ts.isTypeReferenceNode(parent.parent) &&
      parent.parent.typeName === parent) ||
    (ts.isTypeQueryNode(parent) && parent.exprName === node)
  );
}

function getNgModulePopoverArrays(sourceFile: ts.SourceFile): ts.ArrayLiteralExpression[] {
  return getNgModuleClasses(sourceFile).flatMap((moduleClass) =>
    [findNgModuleImportsArray(moduleClass), findNgModuleExportsArray(moduleClass)].filter(
      (array): array is ts.ArrayLiteralExpression => !!array
    )
  );
}

function editNgModulePopoverExportTodos(context: ComponentMigrationSourceContext): TemplateEdit[] {
  return getNgModuleClasses(context.sourceFile).flatMap((moduleClass) => {
    const array = findNgModuleExportsArray(moduleClass);
    if (!array) {
      return [];
    }
    const hasLegacyPopover = array.elements.some((element) => {
      const identifier = ts.isPropertyAccessExpression(element) ? element.name : element;
      return ts.isIdentifier(identifier) && !!getLegacyPopoverImport(identifier, context.typeChecker);
    });
    if (!hasLegacyPopover) {
      return [];
    }
    const edit = editSourceTodo(context.sourceFile, array.parent, LEGACY_EXPORT_TODO);
    return edit ? [edit] : [];
  });
}

function editNgModulePopoverImports(
  context: ComponentMigrationSourceContext,
  scopeEdits: TemplateEdit[]
): TemplateEdit[] {
  return getNgModuleClasses(context.sourceFile).flatMap((moduleClass) => {
    const exportsArray = findNgModuleExportsArray(moduleClass);
    const importsArray = findNgModuleImportsArray(moduleClass);
    if (!exportsArray || !importsArray) {
      return [];
    }
    const exportsLegacyPopover = exportsArray.elements.some((element) => {
      const identifier = ts.isPropertyAccessExpression(element) ? element.name : element;
      return ts.isIdentifier(identifier) && !!getLegacyPopoverImport(identifier, context.typeChecker);
    });
    if (!exportsLegacyPopover) {
      return [];
    }
    const hasDfPopover = importsArray.elements.some(
      (element) => ts.isIdentifier(element) && element.text === 'DfPopover'
    );
    const scopeAddsDfPopover = scopeEdits.some(
      (edit) =>
        edit.start >= importsArray.getStart(context.sourceFile) &&
        edit.end <= importsArray.getEnd() &&
        /\bDfPopover\b/.test(edit.text)
    );
    return hasDfPopover || scopeAddsDfPopover
      ? []
      : editArrayIdentifierImports(context.sourceFile, importsArray, ['DfPopover']);
  });
}

function isNgModuleArrayReference(node: ts.Identifier, arrays: ts.ArrayLiteralExpression[]): boolean {
  const element = ts.isPropertyAccessExpression(node.parent) && node.parent.name === node ? node.parent : node;
  return arrays.some((array) => array.elements.includes(element));
}

function getReplacementNode(node: ts.Identifier): ts.Node {
  const parent = node.parent;
  return (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
    (ts.isQualifiedName(parent) && parent.right === node)
    ? parent
    : node;
}

function isCoveredByScopeEdit(node: ts.Identifier, edits: TemplateEdit[]): boolean {
  return edits.some((edit) => edit.start < edit.end && node.getStart() >= edit.start && node.getEnd() <= edit.end);
}

function getTodoTarget(node: ts.Node): ts.Node {
  let current = node;
  while (current.parent && !ts.isSourceFile(current.parent)) {
    if (ts.isStatement(current) || ts.isPropertyDeclaration(current)) {
      return current;
    }
    current = current.parent;
  }
  return current;
}

function isLegacyPopoverType(type: ts.Type): boolean {
  if (type.isUnionOrIntersection()) {
    return type.types.some(isLegacyPopoverType);
  }
  const symbol = type.aliasSymbol ?? type.getSymbol();
  if (symbol?.getName() !== 'NgbPopover') {
    return false;
  }
  const declaration = symbol.declarations?.[0];
  return !!declaration && declaration.getSourceFile().fileName.includes('@ng-bootstrap');
}

function getUnsupportedMemberName(node: ts.Node): string | null {
  if (ts.isPropertyAccessExpression(node)) {
    return node.name.text;
  }
  if (
    ts.isElementAccessExpression(node) &&
    node.argumentExpression &&
    ts.isStringLiteralLike(node.argumentExpression)
  ) {
    return node.argumentExpression.text;
  }
  return null;
}

export function editPopoverImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const legacyImports = getLegacyPopoverImports(context.sourceFile);
  const scopeEdits = editStandaloneComponentImportsForModules(
    context,
    [NEW_POPOVER_IMPORT, NEW_TOOLTIP_IMPORT, '@angular/common'],
    {
      legacyImports,
      legacyScopeImportedNames: ['NgbPopover'],
      componentKeepsLegacyScope: componentUsesLegacyPopover,
      indirectComponentImportsTodo: {
        code: 'popover.legacy-import',
        message:
          'Component imports use an indirect value. Add the required popover imports after verifying their shape.'
      }
    }
  );
  const legacyArrays = getNgModulePopoverArrays(context.sourceFile);
  const referenceEdits: TemplateEdit[] = [];
  const retypedIdentifiers = new Set<number>();
  let retyped = false;
  const coveredByScope = (node: ts.Identifier) => isCoveredByScopeEdit(node, scopeEdits);
  const legacyReferences: ts.Identifier[] = [];
  const todoEdits: TemplateEdit[] = [];
  const editStarts = new Set<number>();
  const addTodo = (node: ts.Node, todo: MigrationTodo) => {
    const edit = editSourceTodo(context.sourceFile, getTodoTarget(node), todo);
    if (edit && !editStarts.has(edit.start)) {
      todoEdits.push(edit);
      editStarts.add(edit.start);
    }
  };

  function visit(node: ts.Node) {
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === 'configureTestingModule' &&
      ts.isObjectLiteralExpression(node.arguments[0])
    ) {
      for (const property of node.arguments[0].properties) {
        if (
          ts.isPropertyAssignment(property) &&
          property.name.getText(context.sourceFile) === 'imports' &&
          ts.isArrayLiteralExpression(property.initializer)
        ) {
          legacyArrays.push(property.initializer);
        }
      }
    }

    if (ts.isIdentifier(node) && getLegacyPopoverImport(node, context.typeChecker)) {
      if (!ts.isImportSpecifier(node.parent)) {
        legacyReferences.push(node);
      }
      const shouldRetype =
        isTypePosition(node) ||
        isPopoverQueryLocator(node) ||
        isNgModuleArrayReference(node, legacyArrays) ||
        coveredByScope(node);
      if (shouldRetype) {
        if (!coveredByScope(node)) {
          const replacement = getReplacementNode(node);
          referenceEdits.push({
            start: replacement.getStart(context.sourceFile),
            end: replacement.getEnd(),
            text: 'DfPopover'
          });
        }
        retypedIdentifiers.add(node.getStart(context.sourceFile));
        retyped = true;
      }
      if (!retypedIdentifiers.has(node.getStart(context.sourceFile)) && !ts.isImportSpecifier(node.parent)) {
        addTodo(node, PROGRAMMATIC_API_TODO);
      }
    }

    const memberName = getUnsupportedMemberName(node);
    if (
      memberName &&
      !SUPPORTED_MEMBERS.has(memberName) &&
      (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) &&
      isLegacyPopoverType(context.typeChecker.getTypeAtLocation(node.expression))
    ) {
      addTodo(node, {
        code: 'popover.programmatic-api',
        message: `NgbPopover member '${memberName}' has no DfPopover equivalent (DfPopover exposes open(), close(), toggle(), isOpen()). Migrate it manually.`
      });
    }

    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === 'open' &&
      node.arguments.length > 0 &&
      isLegacyPopoverType(context.typeChecker.getTypeAtLocation(node.expression.expression))
    ) {
      addTodo(node, OPEN_CONTEXT_TODO);
    }

    ts.forEachChild(node, visit);
  }
  visit(context.sourceFile);

  edits.push(...scopeEdits, ...referenceEdits);

  if (legacyImports.length) {
    const canRemovePopoverImport = legacyReferences.every((node) =>
      retypedIdentifiers.has(node.getStart(context.sourceFile))
    );
    if (canRemovePopoverImport && legacyImports.some((item) => item.importedName === 'NgbPopover')) {
      edits.push(...removeNamedImports(context.sourceFile, LEGACY_POPOVER_MODULES, ['NgbPopover']));
    }
    edits.push(
      ...editLegacyImportTodos(
        context.sourceFile,
        LEGACY_POPOVER_MODULES,
        (legacyImport) => legacyImport.importedName === 'NgbPopoverModule',
        LEGACY_IMPORT_TODO
      )
    );
  }

  if (retyped) {
    const importEdits = addNamedImports(context.sourceFile, NEW_POPOVER_IMPORT, ['DfPopover']);
    const existingPopoverImport = getComponentNamedImports(
      context.sourceFile,
      [NEW_POPOVER_IMPORT],
      ['DfPopover']
    ).some((namedImport) => namedImport.localName === 'DfPopover');
    const scopeAddsPopoverImport = scopeEdits.some((edit) => {
      const containingImport = context.sourceFile.statements.find(
        (statement) =>
          ts.isImportDeclaration(statement) &&
          edit.start >= statement.getStart(context.sourceFile) &&
          edit.end <= statement.getEnd()
      );
      if (
        containingImport &&
        ts.isImportDeclaration(containingImport) &&
        ts.isStringLiteral(containingImport.moduleSpecifier) &&
        containingImport.moduleSpecifier.text === NEW_POPOVER_IMPORT
      ) {
        return /\bDfPopover\b/.test(edit.text);
      }
      return edit.text.includes(`from '${NEW_POPOVER_IMPORT}'`) && /\bDfPopover\b/.test(edit.text);
    });
    if (!existingPopoverImport && !scopeAddsPopoverImport) {
      edits.push(...importEdits);
    }
  }

  edits.push(...todoEdits);
  edits.push(...editNgModulePopoverImports(context, scopeEdits));
  edits.push(...editNgModulePopoverExportTodos(context));
  return edits;
}
