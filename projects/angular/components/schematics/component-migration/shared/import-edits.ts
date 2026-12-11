import * as ts from 'typescript';
import { TemplateEdit } from './template-edits';

type NodeList<T extends ts.Node> = { elements: ts.NodeArray<T> };

function toModuleNames(moduleNames: string | Iterable<string>): Set<string> {
  return typeof moduleNames === 'string' ? new Set([moduleNames]) : new Set(moduleNames);
}

export function editListElements<T extends ts.Node>(
  list: NodeList<T>,
  elementsToRemove: T[],
  sourceFile: ts.SourceFile
): TemplateEdit[] {
  if (elementsToRemove.length === 0) {
    return [];
  }

  const removeIndexes = new Set(elementsToRemove.map((element) => list.elements.indexOf(element)));
  const edits: TemplateEdit[] = [];
  let index = 0;

  while (index < list.elements.length) {
    if (!removeIndexes.has(index)) {
      index++;
      continue;
    }

    const firstIndex = index;
    while (index + 1 < list.elements.length && removeIndexes.has(index + 1)) {
      index++;
    }

    const lastIndex = index;
    const previous = list.elements[firstIndex - 1];
    const next = list.elements[lastIndex + 1];

    if (next) {
      edits.push({
        start: list.elements[firstIndex].getStart(sourceFile),
        end: next.getStart(sourceFile),
        text: ''
      });
    } else if (previous) {
      edits.push({
        start: previous.getEnd(),
        end: list.elements[lastIndex].getEnd(),
        text: ''
      });
    } else {
      edits.push({
        start: list.elements[firstIndex].getStart(sourceFile),
        end: list.elements[lastIndex].getEnd(),
        text: ''
      });
    }

    index++;
  }

  return edits;
}

export function editListElement<T extends ts.Node>(
  list: NodeList<T>,
  element: T,
  sourceFile: ts.SourceFile
): TemplateEdit {
  return editListElements(list, [element], sourceFile)[0];
}

export function editArrayIdentifierImports(
  sourceFile: ts.SourceFile,
  importsArray: ts.ArrayLiteralExpression,
  symbolNames: string[]
): TemplateEdit[] {
  const existingSymbols = new Set(
    importsArray.elements.flatMap((element) => (ts.isIdentifier(element) ? [element.text] : []))
  );
  const missingSymbols = symbolNames.filter((symbolName) => !existingSymbols.has(symbolName));

  if (missingSymbols.length === 0) {
    return [];
  }

  const insertOffset =
    importsArray.elements.length > 0
      ? importsArray.elements[importsArray.elements.length - 1].getEnd()
      : importsArray.getStart(sourceFile) + 1;

  return [
    {
      start: insertOffset,
      end: insertOffset,
      text: `${importsArray.elements.length > 0 ? ', ' : ''}${missingSymbols.join(', ')}`
    }
  ];
}

function getNamedBindings(statement: ts.ImportDeclaration): ts.NamedImports | null {
  const namedBindings = statement.importClause?.namedBindings;
  return namedBindings && ts.isNamedImports(namedBindings) ? namedBindings : null;
}

function getNamedImportText(sourceFile: ts.SourceFile, element: ts.ImportSpecifier): string {
  return element.getText(sourceFile);
}

export function addNamedImports(sourceFile: ts.SourceFile, moduleName: string, importNames: string[]): TemplateEdit[] {
  const uniqueImportNames = [...new Set(importNames)].sort();
  if (uniqueImportNames.length === 0) {
    return [];
  }

  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      statement.moduleSpecifier.text !== moduleName
    ) {
      continue;
    }

    const namedBindings = getNamedBindings(statement);
    if (namedBindings) {
      const existing = new Set(namedBindings.elements.map((element) => getNamedImportText(sourceFile, element)));
      const missing = uniqueImportNames.filter((importName) => !existing.has(importName));
      if (missing.length === 0) {
        return [];
      }

      const insertOffset =
        namedBindings.elements.length > 0
          ? namedBindings.elements[namedBindings.elements.length - 1].getEnd()
          : namedBindings.getStart(sourceFile) + 1;

      return [
        {
          start: insertOffset,
          end: insertOffset,
          text: namedBindings.elements.length > 0 ? `, ${missing.join(', ')}` : ` ${missing.join(', ')} `
        }
      ];
    }

    if (statement.importClause?.name) {
      const insertOffset = statement.importClause.name.getEnd();
      return [{ start: insertOffset, end: insertOffset, text: `, { ${uniqueImportNames.join(', ')} }` }];
    }
  }

  const firstStatement = sourceFile.statements[0];
  return [
    {
      start: firstStatement?.getStart(sourceFile) ?? 0,
      end: firstStatement?.getStart(sourceFile) ?? 0,
      text: `import { ${uniqueImportNames.join(', ')} } from '${moduleName}';\n`
    }
  ];
}

export function removeNamedImports(
  sourceFile: ts.SourceFile,
  moduleNames: string | Iterable<string>,
  importedNames: Iterable<string>
): TemplateEdit[] {
  const modules = toModuleNames(moduleNames);
  const names = new Set(importedNames);
  const edits: TemplateEdit[] = [];

  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !modules.has(statement.moduleSpecifier.text)
    ) {
      continue;
    }

    const namedBindings = getNamedBindings(statement);
    if (!namedBindings) {
      continue;
    }

    const remaining = namedBindings.elements.filter((element) => {
      const importedName = element.propertyName?.text ?? element.name.text;
      return !names.has(importedName);
    });

    if (remaining.length === namedBindings.elements.length) {
      continue;
    }

    edits.push(
      remaining.length === 0 && !statement.importClause?.name
        ? { start: statement.getFullStart(), end: statement.getEnd(), text: '' }
        : {
            start: namedBindings.getStart(sourceFile),
            end: namedBindings.getEnd(),
            text: `{ ${remaining.map((element) => element.getText(sourceFile)).join(', ')} }`
          }
    );
  }

  return edits;
}
