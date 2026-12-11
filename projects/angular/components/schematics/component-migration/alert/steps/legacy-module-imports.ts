import * as ts from 'typescript';
import { editSourceTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';
import { sourceFileNeedsDfAlert } from './alert-imports';

const LEGACY_NG_BOOTSTRAP_IMPORTS = new Set(['@ng-bootstrap/ng-bootstrap/alert', '@ng-bootstrap/ng-bootstrap']);
const LEGACY_DESIGN_FACTORY_IMPORTS = new Set([
  '@design-factory/design-factory',
  '@design-factory/design-factory/alert'
]);
const NGB_ALERT_MODULE = 'NgbAlertModule';
const DF_ALERT_MODULE = 'DfAlertModule';

function getNamedImportNames(statement: ts.ImportDeclaration): string[] {
  const namedBindings = statement.importClause?.namedBindings;
  if (!namedBindings || !ts.isNamedImports(namedBindings)) {
    return [];
  }

  return namedBindings.elements.map((element) => element.propertyName?.text ?? element.name.text);
}

function getLegacyAlertModuleNames(statement: ts.ImportDeclaration): string[] {
  if (!ts.isStringLiteral(statement.moduleSpecifier)) {
    return [];
  }

  const moduleName = statement.moduleSpecifier.text;
  const importedNames = getNamedImportNames(statement);

  if (LEGACY_NG_BOOTSTRAP_IMPORTS.has(moduleName)) {
    return importedNames.filter((name) => name === NGB_ALERT_MODULE);
  }

  if (LEGACY_DESIGN_FACTORY_IMPORTS.has(moduleName)) {
    return importedNames.filter((name) => name === DF_ALERT_MODULE);
  }

  return [];
}

export function editLegacyModuleImportTodos(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const skipNgbAlertModule = sourceFileNeedsDfAlert(context);

  for (const statement of context.sourceFile.statements) {
    if (!ts.isImportDeclaration(statement)) {
      continue;
    }

    const legacyModuleNames = getLegacyAlertModuleNames(statement).filter(
      (name) => name !== NGB_ALERT_MODULE || !skipNgbAlertModule
    );
    if (legacyModuleNames.length === 0) {
      continue;
    }

    const edit = editSourceTodo(context.sourceFile, statement, {
      code: 'alert.legacy-module-import',
      message:
        'Legacy alert module import remains. Verify whether it is still needed for other legacy components or remove it after alert migration.'
    });
    if (edit) {
      edits.push(edit);
      break;
    }
  }

  return edits;
}
