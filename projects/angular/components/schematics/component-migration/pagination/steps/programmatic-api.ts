import * as ts from 'typescript';
import { findTemplateElements, TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';
import { getImportOfIdentifier } from '../../utils/typescript/imports';
import { getPropertyNameText } from '../../utils/typescript/property-name';

export interface PaginationProgrammaticMigration {
  edits: TemplateEdit[];
  imports: Set<string>;
  hasReferences: boolean;
  hasUnmigratedReferences: boolean;
}

function containingClass(node: ts.Node): ts.ClassDeclaration | undefined {
  for (let parent: ts.Node | undefined = node.parent; parent; parent = parent.parent) {
    if (ts.isClassDeclaration(parent)) {
      return parent;
    }
  }
  return undefined;
}

function containingDeclaration(
  node: ts.Node
): ts.PropertyDeclaration | ts.ParameterDeclaration | ts.VariableDeclaration | undefined {
  for (let parent: ts.Node | undefined = node.parent; parent; parent = parent.parent) {
    if (ts.isPropertyDeclaration(parent) || ts.isParameter(parent) || ts.isVariableDeclaration(parent)) {
      return parent;
    }
    if (ts.isClassDeclaration(parent)) {
      return undefined;
    }
  }
  return undefined;
}

function queryImport(call: ts.CallExpression, context: ComponentMigrationSourceContext) {
  const callee =
    ts.isPropertyAccessExpression(call.expression) && call.expression.name.text === 'required'
      ? call.expression.expression
      : call.expression;
  return ts.isIdentifier(callee) ? getImportOfIdentifier(callee, context.typeChecker) : null;
}

function isAngularQuery(call: ts.CallExpression, context: ComponentMigrationSourceContext): boolean {
  const imported = queryImport(call, context);
  return (
    imported?.moduleName === '@angular/core' &&
    ['ViewChild', 'ViewChildren', 'viewChild', 'viewChildren'].includes(imported.symbolName)
  );
}

function variantForReference(node: ts.Identifier, context: ComponentMigrationSourceContext): string | undefined {
  const component = containingClass(node);
  const templates = component ? context.templatesByComponent.get(component) : undefined;
  if (!templates?.length) {
    return undefined;
  }
  const elements = templates.flatMap((template) =>
    findTemplateElements(template, (element) =>
      ['ngb-pagination', 'df-pagination', 'df-pagination-input'].includes(element.name)
    )
  );
  const declaration = containingDeclaration(node);
  if (declaration && ts.isPropertyDeclaration(declaration)) {
    const calls: ts.Expression[] = (ts.getDecorators(declaration) ?? []).map((decorator) => decorator.expression);
    if (declaration.initializer) {
      calls.push(declaration.initializer);
    }
    for (const call of calls) {
      if (
        !ts.isCallExpression(call) ||
        !isAngularQuery(call, context) ||
        !call.arguments[0] ||
        !ts.isStringLiteral(call.arguments[0])
      ) {
        continue;
      }
      const referenceName = call.arguments[0].text;
      const targets = elements.filter((element) =>
        element.references.some((reference) => reference.name === referenceName)
      );
      if (targets.length === 1) {
        return targets[0].name === 'ngb-pagination'
          ? undefined
          : targets[0].name === 'df-pagination-input'
            ? 'DfPaginationInput'
            : 'DfPagination';
      }
      return undefined;
    }
  }
  if (elements.some((element) => element.name === 'ngb-pagination')) {
    return undefined;
  }
  const variants = new Set(
    elements.map((element) => (element.name === 'df-pagination-input' ? 'DfPaginationInput' : 'DfPagination'))
  );
  return variants.size === 1 ? [...variants][0] : undefined;
}

export function editPaginationProgrammaticApi(
  context: ComponentMigrationSourceContext
): PaginationProgrammaticMigration {
  const edits: TemplateEdit[] = [];
  const imports = new Set<string>();
  const migratedDeclarations = new Set<ts.Declaration>();
  const unmigratedDeclarations = new Set<ts.Declaration>();
  const candidates: Array<{ node: ts.Identifier; variant: string; declaration?: ts.Declaration }> = [];
  let hasReferences = false;
  let hasUnmigratedReferences = false;
  function collect(node: ts.Node) {
    if (ts.isImportDeclaration(node)) {
      return;
    }
    if (ts.isIdentifier(node)) {
      const imported = getImportOfIdentifier(node, context.typeChecker);
      if (
        imported?.symbolName === 'NgbPagination' &&
        ['@ng-bootstrap/ng-bootstrap', '@ng-bootstrap/ng-bootstrap/pagination'].includes(imported.moduleName)
      ) {
        const parent = node.parent;
        const isScope =
          ts.isArrayLiteralExpression(parent) &&
          ts.isPropertyAssignment(parent.parent) &&
          parent.parent.name.getText(context.sourceFile) === 'imports';
        if (!isScope) {
          hasReferences = true;
          const variant = variantForReference(node, context);
          const isQuery = ts.isCallExpression(parent) && isAngularQuery(parent, context);
          const isQueryRead =
            ts.isPropertyAssignment(parent) &&
            getPropertyNameText(parent.name) === 'read' &&
            ts.isObjectLiteralExpression(parent.parent) &&
            ts.isCallExpression(parent.parent.parent) &&
            parent.parent.parent.arguments[1] === parent.parent &&
            isAngularQuery(parent.parent.parent, context);
          const declaration = containingDeclaration(node);
          if (variant && (ts.isTypeReferenceNode(parent) || ts.isTypeQueryNode(parent) || isQuery || isQueryRead)) {
            candidates.push({ node, variant, declaration });
          } else {
            hasUnmigratedReferences = true;
            if (declaration) {
              unmigratedDeclarations.add(declaration);
            }
          }
        }
      }
    }
    ts.forEachChild(node, collect);
  }
  collect(context.sourceFile);
  for (const { node, variant, declaration } of candidates) {
    if (declaration && unmigratedDeclarations.has(declaration)) {
      continue;
    }
    edits.push({ start: node.getStart(context.sourceFile), end: node.getEnd(), text: variant });
    imports.add(variant);
    if (declaration) {
      migratedDeclarations.add(declaration);
    }
  }
  function methods(node: ts.Node) {
    if (ts.isPropertyAccessExpression(node) && node.name.text === 'selectPage') {
      const receiver = ts.isCallExpression(node.expression) ? node.expression.expression : node.expression;
      const symbol = context.typeChecker.getSymbolAtLocation(receiver);
      if (symbol?.declarations?.some((declaration) => migratedDeclarations.has(declaration))) {
        edits.push({ start: node.name.getStart(context.sourceFile), end: node.name.getEnd(), text: 'select' });
      }
    }
    ts.forEachChild(node, methods);
  }
  methods(context.sourceFile);
  return { edits, imports, hasReferences, hasUnmigratedReferences };
}
