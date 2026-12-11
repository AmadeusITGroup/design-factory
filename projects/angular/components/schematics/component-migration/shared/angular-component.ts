import * as ts from 'typescript';

export function findComponentMetadata(component: ts.ClassDeclaration): ts.ObjectLiteralExpression | null {
  for (const decorator of ts.getDecorators(component) ?? []) {
    const expression = decorator.expression;
    if (
      !ts.isCallExpression(expression) ||
      !ts.isIdentifier(expression.expression) ||
      expression.expression.text !== 'Component'
    ) {
      continue;
    }

    const [metadata] = expression.arguments;
    if (metadata && ts.isObjectLiteralExpression(metadata)) {
      return metadata;
    }
  }

  return null;
}

export function findComponentImportsArray(component: ts.ClassDeclaration): ts.ArrayLiteralExpression | null {
  const metadata = findComponentMetadata(component);
  if (!metadata) {
    return null;
  }

  for (const property of metadata.properties) {
    if (
      ts.isPropertyAssignment(property) &&
      property.name.getText(component.getSourceFile()) === 'imports' &&
      ts.isArrayLiteralExpression(property.initializer)
    ) {
      return property.initializer;
    }
  }

  return null;
}

export function isExplicitlyNonStandaloneComponent(component: ts.ClassDeclaration): boolean {
  const metadata = findComponentMetadata(component);
  if (!metadata) {
    return false;
  }

  return metadata.properties.some(
    (property) =>
      ts.isPropertyAssignment(property) &&
      property.name.getText(component.getSourceFile()) === 'standalone' &&
      property.initializer.kind === ts.SyntaxKind.FalseKeyword
  );
}

export function findNgModuleMetadata(moduleClass: ts.ClassDeclaration): ts.ObjectLiteralExpression | null {
  for (const decorator of ts.getDecorators(moduleClass) ?? []) {
    const expression = decorator.expression;
    if (
      !ts.isCallExpression(expression) ||
      !ts.isIdentifier(expression.expression) ||
      expression.expression.text !== 'NgModule'
    ) {
      continue;
    }

    const [metadata] = expression.arguments;
    if (metadata && ts.isObjectLiteralExpression(metadata)) {
      return metadata;
    }
  }

  return null;
}

function findNgModuleArrayProperty(
  moduleClass: ts.ClassDeclaration,
  propertyName: string
): ts.ArrayLiteralExpression | null {
  const metadata = findNgModuleMetadata(moduleClass);
  if (!metadata) {
    return null;
  }

  for (const property of metadata.properties) {
    if (
      ts.isPropertyAssignment(property) &&
      property.name.getText(moduleClass.getSourceFile()) === propertyName &&
      ts.isArrayLiteralExpression(property.initializer)
    ) {
      return property.initializer;
    }
  }

  return null;
}

export function findNgModuleDeclarationsArray(moduleClass: ts.ClassDeclaration): ts.ArrayLiteralExpression | null {
  return findNgModuleArrayProperty(moduleClass, 'declarations');
}

export function findNgModuleImportsArray(moduleClass: ts.ClassDeclaration): ts.ArrayLiteralExpression | null {
  return findNgModuleArrayProperty(moduleClass, 'imports');
}

export function findNgModuleExportsArray(moduleClass: ts.ClassDeclaration): ts.ArrayLiteralExpression | null {
  return findNgModuleArrayProperty(moduleClass, 'exports');
}

export function findDecoratorImportsArrays(sourceFile: ts.SourceFile): ts.ArrayLiteralExpression[] {
  const arrays: ts.ArrayLiteralExpression[] = [];

  const visitNode = (node: ts.Node) => {
    if (ts.isClassDeclaration(node)) {
      for (const decorator of ts.getDecorators(node) ?? []) {
        const expression = decorator.expression;
        const metadata = ts.isCallExpression(expression) ? expression.arguments[0] : undefined;
        if (!metadata || !ts.isObjectLiteralExpression(metadata)) {
          continue;
        }

        for (const property of metadata.properties) {
          if (
            ts.isPropertyAssignment(property) &&
            property.name.getText(sourceFile) === 'imports' &&
            ts.isArrayLiteralExpression(property.initializer)
          ) {
            arrays.push(property.initializer);
          }
        }
      }
    }

    ts.forEachChild(node, visitNode);
  };

  visitNode(sourceFile);
  return arrays;
}

export function getNgModuleClasses(sourceFile: ts.SourceFile): ts.ClassDeclaration[] {
  return sourceFile.statements.filter(
    (statement): statement is ts.ClassDeclaration =>
      ts.isClassDeclaration(statement) && !!findNgModuleMetadata(statement)
  );
}

export function resolveClassDeclaration(
  typeChecker: ts.TypeChecker,
  expression: ts.Expression
): ts.ClassDeclaration | null {
  if (!ts.isIdentifier(expression)) {
    return null;
  }

  const symbol = typeChecker.getSymbolAtLocation(expression);
  if (!symbol) {
    return null;
  }

  const resolvedSymbol = symbol.flags & ts.SymbolFlags.Alias ? typeChecker.getAliasedSymbol(symbol) : symbol;
  const declaration = resolvedSymbol.valueDeclaration ?? resolvedSymbol.declarations?.[0];
  return declaration && ts.isClassDeclaration(declaration) ? declaration : null;
}
