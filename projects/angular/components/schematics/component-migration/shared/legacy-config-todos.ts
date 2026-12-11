import * as ts from 'typescript';
import { getImportOfIdentifier } from '../utils/typescript/imports';
import { editSourceTodo, MigrationTodo } from './todo-comments';
import { TemplateEdit } from './template-edits';
import { ComponentMigrationSourceContext } from './types';

const LEGACY_CONFIG_IMPORTS = new Set([
  '@ng-bootstrap/ng-bootstrap',
  '@ng-bootstrap/ng-bootstrap/accordion',
  '@ng-bootstrap/ng-bootstrap/alert',
  '@ng-bootstrap/ng-bootstrap/dropdown',
  '@ng-bootstrap/ng-bootstrap/modal',
  '@ng-bootstrap/ng-bootstrap/nav',
  '@ng-bootstrap/ng-bootstrap/pagination',
  '@ng-bootstrap/ng-bootstrap/rating',
  '@ng-bootstrap/ng-bootstrap/toast',
  '@ng-bootstrap/ng-bootstrap/tooltip',
  '@ng-bootstrap/ng-bootstrap/popover'
]);

const LEGACY_CONFIG_TODOS: Record<string, MigrationTodo> = {
  NgbAccordionConfig: {
    code: 'accordion.config',
    marker: 'human',
    message:
      'Legacy NgbAccordionConfig is not supported anymore. Review this configuration and migrate supported defaults to provideDfAccordionConfig().'
  },
  NgbAlertConfig: {
    code: 'alert.config',
    marker: 'human',
    message:
      'Legacy NgbAlertConfig is not supported anymore. Review this configuration and migrate supported defaults to provideDfAlertConfig().'
  },
  NgbDropdownConfig: {
    code: 'dropdown.config',
    marker: 'human',
    message:
      'Legacy NgbDropdownConfig is not supported anymore. DfDropdown has no provideDfDropdownConfig() equivalent yet; review this configuration manually.'
  },
  NgbModalConfig: {
    code: 'modal.config',
    marker: 'human',
    message:
      'NgbModalConfig has no one-to-one replacement. Use provideDfModalConfig for global animation/close-label defaults and pass other reactive options to open().'
  },
  NgbNavConfig: {
    code: 'tabset.config',
    marker: 'human',
    message:
      'Legacy NgbNavConfig is not supported anymore. Review this configuration and migrate the animation default to provideDfTabSetConfig({ animated }).'
  },
  NgbPaginationConfig: {
    code: 'pagination.config',
    marker: 'human',
    message:
      'NgbPaginationConfig has no one-to-one replacement. Move behavioral defaults to explicit inputs; provideDfPaginationConfig only configures accessible labels.'
  },
  NgbRatingConfig: {
    code: 'rating.config',
    marker: 'human',
    message:
      'Legacy NgbRatingConfig only partially maps to the new API. Review defaults using the rating migration guide.'
  },
  NgbTooltipConfig: {
    code: 'tooltip.config',
    marker: 'human',
    message:
      'Legacy NgbTooltipConfig is not supported anymore. Review this configuration and migrate supported defaults to provideDfTooltipConfig().'
  },
  NgbToastConfig: {
    code: 'toast.config',
    marker: 'human',
    message:
      'Legacy NgbToastConfig is not supported anymore. Migrate animation to provideDfToastConfig(); set autoHide, delay and ariaLive on each df-toast.'
  },
  NgbPopoverConfig: {
    code: 'popover.config',
    marker: 'human',
    message:
      'Legacy NgbPopoverConfig is not supported anymore. Review this configuration and migrate supported defaults manually.'
  }
};

function getImportedConfigNames(statement: ts.ImportDeclaration): string[] {
  if (!ts.isStringLiteral(statement.moduleSpecifier) || !LEGACY_CONFIG_IMPORTS.has(statement.moduleSpecifier.text)) {
    return [];
  }

  const namedBindings = statement.importClause?.namedBindings;
  if (!namedBindings || !ts.isNamedImports(namedBindings)) {
    return [];
  }

  return namedBindings.elements
    .map((element) => element.propertyName?.text ?? element.name.text)
    .filter((symbolName) => LEGACY_CONFIG_TODOS[symbolName]);
}

function isLegacyConfigIdentifier(node: ts.Identifier, context: ComponentMigrationSourceContext): string | null {
  const importData = getImportOfIdentifier(node, context.typeChecker);
  if (!importData || !LEGACY_CONFIG_IMPORTS.has(importData.moduleName) || !LEGACY_CONFIG_TODOS[importData.symbolName]) {
    return null;
  }
  return importData.symbolName;
}

export function editLegacyConfigTodos(
  context: ComponentMigrationSourceContext,
  configNames: Iterable<string>
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const requestedConfigNames = new Set(configNames);
  const reportedConfigNames = new Set<string>();

  function addTodo(configName: string, node: ts.Node) {
    if (!requestedConfigNames.has(configName) || reportedConfigNames.has(configName)) {
      return;
    }

    const edit = editSourceTodo(context.sourceFile, node, LEGACY_CONFIG_TODOS[configName]);
    if (edit) {
      edits.push(edit);
    }
    reportedConfigNames.add(configName);
  }

  for (const statement of context.sourceFile.statements) {
    if (ts.isImportDeclaration(statement)) {
      for (const configName of getImportedConfigNames(statement)) {
        addTodo(configName, statement);
      }
    }
  }

  function visit(node: ts.Node) {
    if (ts.isIdentifier(node)) {
      const configName = isLegacyConfigIdentifier(node, context);
      if (configName) {
        addTodo(configName, node);
      }
    }

    if (reportedConfigNames.size < requestedConfigNames.size) {
      ts.forEachChild(node, visit);
    }
  }

  visit(context.sourceFile);
  return edits;
}
