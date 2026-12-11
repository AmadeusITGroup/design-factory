import * as ts from 'typescript';
import { findComponentImportsArray } from './angular-component';
import { editListElement } from './import-edits';
import { TemplateEdit } from './template-edits';
import { ComponentMigrationSourceContext } from './types';

const legacyDesignFactoryImport = '@design-factory/design-factory';
const iconDirectiveName = 'DfInsertIconDirective';

function componentStillNeedsIconDirective(templates: string[]): boolean {
  return templates.some((template) => template.includes('dfInsertAlertIcon') || template.includes('dfInsertToastIcon'));
}

function editComponentImports(context: ComponentMigrationSourceContext): {
  edits: TemplateEdit[];
  removedRanges: TemplateEdit[];
} {
  const edits: TemplateEdit[] = [];
  const removedRanges: TemplateEdit[] = [];

  for (const [component, templates] of context.templatesByComponent) {
    if (componentStillNeedsIconDirective(templates)) {
      continue;
    }

    const importsArray = findComponentImportsArray(component);
    const importElement = importsArray?.elements.find(
      (element) => ts.isIdentifier(element) && element.text === iconDirectiveName
    );
    if (importsArray && importElement) {
      const edit = editListElement(importsArray, importElement, context.sourceFile);
      edits.push(edit);
      removedRanges.push({ ...edit, text: '' });
    }
  }

  return { edits, removedRanges };
}

function isInsideRange(node: ts.Node, ranges: TemplateEdit[]): boolean {
  return ranges.some((range) => node.getStart() >= range.start && node.getEnd() <= range.end);
}

function hasRemainingIconDirectiveUsage(sourceFile: ts.SourceFile, removedRanges: TemplateEdit[]): boolean {
  let found = false;

  const visitNode = (node: ts.Node) => {
    if (found) {
      return;
    }

    if (ts.isIdentifier(node) && node.text === iconDirectiveName) {
      if (!ts.isImportSpecifier(node.parent) && !isInsideRange(node, removedRanges)) {
        found = true;
        return;
      }
    }

    ts.forEachChild(node, visitNode);
  };

  ts.forEachChild(sourceFile, visitNode);
  return found;
}

function editImportDeclaration(sourceFile: ts.SourceFile): TemplateEdit[] {
  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      statement.moduleSpecifier.text !== legacyDesignFactoryImport
    ) {
      continue;
    }

    const namedBindings = statement.importClause?.namedBindings;
    if (!namedBindings || !ts.isNamedImports(namedBindings)) {
      continue;
    }

    const importSpecifier = namedBindings.elements.find((element) => element.name.text === iconDirectiveName);
    if (!importSpecifier) {
      continue;
    }

    if (namedBindings.elements.length === 1 && !statement.importClause?.name) {
      return [
        {
          start: statement.getFullStart(),
          end: statement.getEnd(),
          text: ''
        }
      ];
    }

    return [editListElement(namedBindings, importSpecifier, sourceFile)];
  }

  return [];
}

export function editIconDirectiveImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const { edits, removedRanges } = editComponentImports(context);

  if (edits.length > 0 && !hasRemainingIconDirectiveUsage(context.sourceFile, removedRanges)) {
    edits.push(...editImportDeclaration(context.sourceFile));
  }

  return edits;
}
