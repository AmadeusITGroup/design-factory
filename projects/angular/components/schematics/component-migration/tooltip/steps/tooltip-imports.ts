import * as ts from 'typescript';
import {
  ComponentNamedImport,
  editComponentScopeImports,
  editLegacyImportTodos,
  editRemovableLegacyImports,
  getComponentNamedImports
} from '../../shared/component-imports';
import { sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const NEW_TOOLTIP_IMPORT = '@design-factory/angular/tooltip';
const DF_TOOLTIP = 'DfTooltip';
const NEW_OVERFLOW_TOOLTIP_IMPORT = '@design-factory/angular/tooltip/overflow';
const DF_OVERFLOW_TOOLTIP = 'DfOverflowTooltip';
const LEGACY_NG_BOOTSTRAP_IMPORTS = new Set(['@ng-bootstrap/ng-bootstrap/tooltip', '@ng-bootstrap/ng-bootstrap']);
const LEGACY_DESIGN_FACTORY_IMPORTS = new Set([
  '@design-factory/design-factory',
  '@design-factory/design-factory/tooltip'
]);
const LEGACY_TOOLTIP_IMPORTS = new Set([...LEGACY_NG_BOOTSTRAP_IMPORTS, ...LEGACY_DESIGN_FACTORY_IMPORTS]);
const LEGACY_DIRECTIVE_SCOPE_SYMBOLS = new Set(['NgbTooltip']);
const LEGACY_MODULE_SCOPE_SYMBOLS = new Set(['NgbTooltipModule', 'DfTooltipModule']);
const LEGACY_SCOPE_SYMBOLS = new Set([...LEGACY_DIRECTIVE_SCOPE_SYMBOLS, ...LEGACY_MODULE_SCOPE_SYMBOLS]);
const LEGACY_TRUNCATE_SCOPE_SYMBOLS = new Set(['DfTooltipTruncateDirective']);
const LEGACY_IMPORT_SYMBOLS = new Set([...LEGACY_SCOPE_SYMBOLS, 'DfTooltipTruncateDirective', 'NgbTooltipConfig']);

function componentUsesDfTooltip(templates: string[]): boolean {
  return templates.some((template) => /(?:\[)?dfTooltip(?:\]|=|\s|>)/.test(template));
}

function componentUsesDfOverflowTooltip(templates: string[]): boolean {
  return templates.some((template) => /(?:\[)?dfOverflowTooltip(?:\]|=|\s|>)/.test(template));
}

function componentUsesLegacyTooltip(templates: string[]): boolean {
  return templates.some((template) =>
    /(^|[\s<])(?:\[)?ngbTooltip(?:\]|=|\s|>)/.test(template.replace(/<!--[\s\S]*?-->/g, ''))
  );
}

function componentKeepsTooltipLegacyScope(templates: string[]): boolean {
  return componentUsesLegacyTooltip(templates) || componentUsesDfTooltip(templates);
}

function sourceFileNeedsDfTooltip(context: ComponentMigrationSourceContext): boolean {
  return sourceFileNeedsComponentTemplate(context, componentUsesDfTooltip);
}

function sourceFileNeedsDfOverflowTooltip(context: ComponentMigrationSourceContext): boolean {
  return sourceFileNeedsComponentTemplate(context, componentUsesDfOverflowTooltip);
}

function getLegacyTooltipImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_TOOLTIP_IMPORTS, LEGACY_IMPORT_SYMBOLS);
}

function editUnusedLegacyImportDeclarations(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[]
) {
  const sourceNeedsLegacyTooltip = sourceFileNeedsComponentTemplate(context, componentUsesLegacyTooltip);

  return editRemovableLegacyImports(context.sourceFile, LEGACY_TOOLTIP_IMPORTS, legacyImports, (legacyImport) => {
    if (LEGACY_MODULE_SCOPE_SYMBOLS.has(legacyImport.importedName)) {
      return false;
    }

    if (sourceNeedsLegacyTooltip && LEGACY_DIRECTIVE_SCOPE_SYMBOLS.has(legacyImport.importedName)) {
      return false;
    }

    return true;
  });
}

function editRemainingLegacyImportTodos(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const sourceNeedsLegacyTooltip = sourceFileNeedsComponentTemplate(context, componentUsesLegacyTooltip);

  return editLegacyImportTodos(
    context.sourceFile,
    LEGACY_TOOLTIP_IMPORTS,
    (legacyImport) =>
      LEGACY_MODULE_SCOPE_SYMBOLS.has(legacyImport.importedName) ||
      (sourceNeedsLegacyTooltip && LEGACY_DIRECTIVE_SCOPE_SYMBOLS.has(legacyImport.importedName)),
    {
      code: 'tooltip.legacy-import',
      message:
        'Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.'
    }
  );
}

function hasLegacyTruncateImport(legacyImports: ComponentNamedImport[]): boolean {
  return legacyImports.some((legacyImport) => legacyImport.importedName === 'DfTooltipTruncateDirective');
}

export function editTooltipImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const legacyImports = getLegacyTooltipImports(context.sourceFile);

  if (sourceFileNeedsDfTooltip(context)) {
    const scopeEdits = editComponentScopeImports({
      context,
      newImport: { moduleName: NEW_TOOLTIP_IMPORT, symbolName: DF_TOOLTIP },
      componentNeedsNewImport: componentUsesDfTooltip,
      componentKeepsLegacyScope: componentUsesLegacyTooltip,
      legacyImports,
      legacyScopeImportedNames: LEGACY_DIRECTIVE_SCOPE_SYMBOLS,
      indirectComponentImportsTodo: {
        code: 'tooltip.indirect-component-imports',
        message:
          'Component imports use an indirect value. Add DfTooltip to that imports value after verifying its shape.'
      }
    });
    edits.push(...scopeEdits.edits);
  }

  if (sourceFileNeedsDfOverflowTooltip(context) || hasLegacyTruncateImport(legacyImports)) {
    const overflowScopeEdits = editComponentScopeImports({
      context,
      newImport: { moduleName: NEW_OVERFLOW_TOOLTIP_IMPORT, symbolName: DF_OVERFLOW_TOOLTIP },
      componentNeedsNewImport: componentUsesDfOverflowTooltip,
      componentKeepsLegacyScope: componentKeepsTooltipLegacyScope,
      legacyImports,
      legacyScopeImportedNames: LEGACY_DIRECTIVE_SCOPE_SYMBOLS,
      cleanupScopeImportedNames: LEGACY_TRUNCATE_SCOPE_SYMBOLS,
      indirectComponentImportsTodo: {
        code: 'tooltip.indirect-component-imports',
        message:
          'Component imports use an indirect value. Add DfOverflowTooltip to that imports value after verifying its shape.'
      }
    });
    edits.push(...overflowScopeEdits.edits);
  }

  if (legacyImports.length === 0) {
    return edits;
  }

  edits.push(...editUnusedLegacyImportDeclarations(context, legacyImports));
  edits.push(...editRemainingLegacyImportTodos(context));

  return edits;
}
