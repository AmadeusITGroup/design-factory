import * as ts from 'typescript';
import {
  findComponentImportsArray,
  findComponentMetadata,
  findNgModuleDeclarationsArray,
  findNgModuleImportsArray,
  findNgModuleMetadata,
  getNgModuleClasses,
  isExplicitlyNonStandaloneComponent,
  resolveClassDeclaration
} from '../../shared/angular-component';
import {
  ComponentNamedImport,
  editLegacyImportTodos,
  findIdentifierReferencesOutsideImports,
  getComponentNamedImports,
  hasIdentifierReferenceOutsideImports
} from '../../shared/component-imports';
import { moduleDeclaresComponentTemplate, sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import { addNamedImports, removeNamedImports } from '../../shared/import-edits';
import { editSourceTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext, StandaloneImportRequirement } from '../../shared/types';
import { DROPDOWN_IMPORTS } from './template-imports';

const LEGACY_DROPDOWN_IMPORTS = new Set(['@ng-bootstrap/ng-bootstrap/dropdown', '@ng-bootstrap/ng-bootstrap']);
const NGB_DROPDOWN = 'NgbDropdown';
const DF_DROPDOWN = 'DfDropdown';
const LEGACY_DIRECTIVE_SCOPE_SYMBOLS = new Set([
  NGB_DROPDOWN,
  'NgbDropdownAnchor',
  'NgbDropdownButtonItem',
  'NgbDropdownItem',
  'NgbDropdownMenu',
  'NgbDropdownToggle'
]);
const LEGACY_MODULE_SCOPE_SYMBOLS = new Set(['NgbDropdownModule']);
const LEGACY_IMPORT_SYMBOLS = new Set([
  ...LEGACY_DIRECTIVE_SCOPE_SYMBOLS,
  ...LEGACY_MODULE_SCOPE_SYMBOLS,
  'NgbDropdownConfig'
]);

function componentUsesLegacyDropdown(templates: string[]): boolean {
  return templates.some((template) =>
    /(^|[\s<])(?:\[)?ngbDropdown(?:\]|=|\s|>)/.test(template.replace(/<!--[\s\S]*?-->/g, ''))
  );
}

function componentUsesDfDropdown(templates: string[]): boolean {
  return templates.some((template) => template.includes('<df-dropdown') || template.includes('</df-dropdown>'));
}

function getLegacyDropdownImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_DROPDOWN_IMPORTS, LEGACY_IMPORT_SYMBOLS);
}

function getLegacyLocalNames(legacyImports: ComponentNamedImport[], importedNames: Set<string>): Set<string> {
  return new Set(
    legacyImports
      .filter((legacyImport) => importedNames.has(legacyImport.importedName))
      .map((legacyImport) => legacyImport.localName)
  );
}

function editUnusedLegacyImportDeclarations(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  migratedLocalNames: Set<string>
) {
  const sourceNeedsLegacyDropdown = sourceFileNeedsComponentTemplate(context, componentUsesLegacyDropdown);

  const removableImports = legacyImports
    .filter((legacyImport) => {
      if (LEGACY_MODULE_SCOPE_SYMBOLS.has(legacyImport.importedName)) {
        return false;
      }

      if (sourceNeedsLegacyDropdown && LEGACY_DIRECTIVE_SCOPE_SYMBOLS.has(legacyImport.importedName)) {
        return false;
      }

      return LEGACY_DIRECTIVE_SCOPE_SYMBOLS.has(legacyImport.importedName);
    })
    .filter(
      (legacyImport) =>
        migratedLocalNames.has(legacyImport.localName) ||
        !hasIdentifierReferenceOutsideImports(context.sourceFile, legacyImport.localName)
    )
    .map((legacyImport) => legacyImport.importedName);

  return removeNamedImports(context.sourceFile, LEGACY_DROPDOWN_IMPORTS, removableImports);
}

function getSortedSymbolNames(requirements: StandaloneImportRequirement[]): string[] {
  return [...new Set(requirements.map((requirement) => requirement.symbolName))].sort();
}

function getRequirementsByModule(requirements: StandaloneImportRequirement[]): Map<string, string[]> {
  const requirementsByModule = new Map<string, StandaloneImportRequirement[]>();
  for (const requirement of requirements) {
    const moduleRequirements = requirementsByModule.get(requirement.moduleName) ?? [];
    moduleRequirements.push(requirement);
    requirementsByModule.set(requirement.moduleName, moduleRequirements);
  }

  return new Map(
    [...requirementsByModule.entries()].map(([moduleName, moduleRequirements]) => [
      moduleName,
      getSortedSymbolNames(moduleRequirements)
    ])
  );
}

function findComponentImportsProperty(
  sourceFile: ts.SourceFile,
  component: ts.ClassDeclaration
): ts.PropertyAssignment | null {
  const metadata = findComponentMetadata(component);
  if (!metadata) {
    return null;
  }

  for (const property of metadata.properties) {
    if (ts.isPropertyAssignment(property) && property.name.getText(sourceFile) === 'imports') {
      return property;
    }
  }

  return null;
}

function editNewComponentImportsProperty(component: ts.ClassDeclaration, symbolNames: string[]): TemplateEdit[] {
  const metadata = findComponentMetadata(component);
  const lastProperty = metadata?.properties[metadata.properties.length - 1];
  if (!lastProperty) {
    return [];
  }

  return [
    { start: lastProperty.getEnd(), end: lastProperty.getEnd(), text: `,\n  imports: [${symbolNames.join(', ')}]` }
  ];
}

function editNewNgModuleImportsProperty(moduleClass: ts.ClassDeclaration, symbolNames: string[]): TemplateEdit[] {
  const metadata = findNgModuleMetadata(moduleClass);
  const lastProperty = metadata?.properties[metadata.properties.length - 1];
  if (!lastProperty) {
    return [];
  }

  return [
    { start: lastProperty.getEnd(), end: lastProperty.getEnd(), text: `,\n  imports: [${symbolNames.join(', ')}]` }
  ];
}

function isDeclaredInSourceNgModule(context: ComponentMigrationSourceContext, component: ts.ClassDeclaration): boolean {
  return getNgModuleClasses(context.sourceFile).some((moduleClass) => {
    const declarations = findNgModuleDeclarationsArray(moduleClass);
    return declarations?.elements.some(
      (element) => resolveClassDeclaration(context.typeChecker, element) === component
    );
  });
}

function editImportsArrayContents(
  context: ComponentMigrationSourceContext,
  importsArray: ts.ArrayLiteralExpression,
  requirements: StandaloneImportRequirement[],
  removableLocalNames: Set<string>
): TemplateEdit[] {
  const requiredSymbols = getSortedSymbolNames(requirements);
  const remaining = importsArray.elements
    .map((element) => element.getText(context.sourceFile))
    .filter((elementText) => !removableLocalNames.has(elementText));
  const existing = new Set(remaining);
  const missing = requiredSymbols.filter((symbolName) => !existing.has(symbolName));
  if (remaining.length === importsArray.elements.length && missing.length === 0) {
    return [];
  }

  const elements = [...remaining, ...missing];

  return [
    {
      start: importsArray.getStart(context.sourceFile) + 1,
      end: importsArray.getEnd() - 1,
      text: elements.join(', ')
    }
  ];
}

function addTopLevelImports(
  sourceFile: ts.SourceFile,
  fileRequirements: StandaloneImportRequirement[]
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  for (const [moduleName, symbolNames] of getRequirementsByModule(fileRequirements)) {
    edits.push(...addNamedImports(sourceFile, moduleName, symbolNames));
  }
  return edits;
}

function editDropdownStandaloneImports(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  additionalTopLevelImportNames: Iterable<string> = []
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const fileRequirements: StandaloneImportRequirement[] = [];
  const removableLocalNames = getLegacyLocalNames(legacyImports, LEGACY_DIRECTIVE_SCOPE_SYMBOLS);

  for (const [component, requirements] of context.standaloneImportsByComponent) {
    if (isExplicitlyNonStandaloneComponent(component)) {
      continue;
    }

    const keepsLegacyDropdown = componentUsesLegacyDropdown(context.templatesByComponent.get(component) ?? []);
    const importsArray = findComponentImportsArray(component);
    if (importsArray) {
      edits.push(
        ...editImportsArrayContents(
          context,
          importsArray,
          requirements,
          keepsLegacyDropdown ? new Set<string>() : removableLocalNames
        )
      );
      if (requirements.length > 0) {
        fileRequirements.push(...requirements);
      }
      continue;
    }

    if (requirements.length === 0) {
      continue;
    }

    const importsProperty = findComponentImportsProperty(context.sourceFile, component);
    if (importsProperty) {
      if (!ts.isArrayLiteralExpression(importsProperty.initializer)) {
        const edit = editSourceTodo(context.sourceFile, importsProperty, {
          code: 'dropdown.indirect-component-imports',
          message:
            'Component imports use an indirect value. Add the required DF dropdown imports after verifying its shape.'
        });
        if (edit) {
          edits.push(edit);
        }
      }
      continue;
    }

    if (isDeclaredInSourceNgModule(context, component)) {
      continue;
    }

    edits.push(...editNewComponentImportsProperty(component, getSortedSymbolNames(requirements)));
    fileRequirements.push(...requirements);
  }

  for (const moduleClass of getNgModuleClasses(context.sourceFile)) {
    const declarationsArray = findNgModuleDeclarationsArray(moduleClass);
    if (!declarationsArray) {
      continue;
    }

    const requirements = declarationsArray.elements.flatMap((element) => {
      const component = resolveClassDeclaration(context.typeChecker, element);
      return component ? (context.projectStandaloneImportsByComponent.get(component) ?? []) : [];
    });
    if (requirements.length === 0) {
      continue;
    }

    const symbolNames = getSortedSymbolNames(requirements);
    const importsArray = findNgModuleImportsArray(moduleClass);
    if (importsArray) {
      const keepsLegacyDropdown = moduleDeclaresComponentTemplate(context, moduleClass, componentUsesLegacyDropdown);
      edits.push(
        ...editImportsArrayContents(
          context,
          importsArray,
          requirements,
          keepsLegacyDropdown ? new Set<string>() : removableLocalNames
        )
      );
    } else {
      edits.push(...editNewNgModuleImportsProperty(moduleClass, symbolNames));
    }
    fileRequirements.push(...requirements);
  }

  for (const symbolName of additionalTopLevelImportNames) {
    fileRequirements.push({ moduleName: DROPDOWN_IMPORTS.dropdown.moduleName, symbolName });
  }

  edits.push(...addTopLevelImports(context.sourceFile, fileRequirements));
  return edits;
}

function editProgrammaticApiTodos(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  migratedLocalNames: Set<string>
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];

  if (migratedLocalNames.size > 0) {
    const edit = editSourceTodo(context.sourceFile, context.sourceFile, {
      code: 'dropdown.programmatic-api',
      marker: 'human',
      message:
        'Dropdown TypeScript references were migrated to DfDropdown. Verify open, close, toggle, isOpen, ViewChild, and ViewChildren behavior manually.'
    });
    if (edit) {
      edits.push(edit);
    }
  }

  for (const legacyImport of legacyImports) {
    if (
      legacyImport.importedName !== NGB_DROPDOWN ||
      migratedLocalNames.has(legacyImport.localName) ||
      !hasIdentifierReferenceOutsideImports(context.sourceFile, legacyImport.localName)
    ) {
      continue;
    }

    const edit = editSourceTodo(context.sourceFile, context.sourceFile, {
      code: 'dropdown.programmatic-api',
      marker: 'human',
      message:
        'NgbDropdown is still referenced in TypeScript. Replace ViewChild, ViewChildren, open, close, toggle, and isOpen usage with the new API manually.'
    });
    if (edit) {
      edits.push(edit);
    }
    break;
  }

  return edits;
}

function getNewDropdownImportName(legacyImport: ComponentNamedImport): string {
  return legacyImport.importedName === NGB_DROPDOWN && legacyImport.localName !== NGB_DROPDOWN
    ? `${DF_DROPDOWN} as ${legacyImport.localName}`
    : DF_DROPDOWN;
}

function getDropdownScopeName(legacyImport: ComponentNamedImport): string {
  return legacyImport.importedName === NGB_DROPDOWN && legacyImport.localName !== NGB_DROPDOWN
    ? legacyImport.localName
    : DF_DROPDOWN;
}

function editNgbDropdownReferences(
  sourceFile: ts.SourceFile,
  legacyImports: ComponentNamedImport[],
  newImports: Set<string>,
  migratedLocalNames: Set<string>
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const dropdownImports = legacyImports.filter((legacyImport) => legacyImport.importedName === NGB_DROPDOWN);
  const dropdownImportsByLocalName = new Map(
    dropdownImports.map((legacyImport) => [legacyImport.localName, legacyImport])
  );

  for (const reference of findIdentifierReferencesOutsideImports(sourceFile, dropdownImportsByLocalName.keys())) {
    const legacyImport = dropdownImportsByLocalName.get(reference.name)!;
    const replacement = getDropdownScopeName(legacyImport);
    newImports.add(getNewDropdownImportName(legacyImport));
    migratedLocalNames.add(legacyImport.localName);
    if (reference.name !== replacement) {
      edits.push({ start: reference.start, end: reference.end, text: replacement });
    }
  }

  return edits;
}

function editRemainingLegacyImportTodos(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[]
): TemplateEdit[] {
  if (legacyImports.length === 0) {
    return [];
  }

  const sourceNeedsLegacyDropdown = sourceFileNeedsComponentTemplate(context, componentUsesLegacyDropdown);

  return editLegacyImportTodos(
    context.sourceFile,
    LEGACY_DROPDOWN_IMPORTS,
    (legacyImport) =>
      LEGACY_MODULE_SCOPE_SYMBOLS.has(legacyImport.importedName) ||
      (sourceNeedsLegacyDropdown && LEGACY_DIRECTIVE_SCOPE_SYMBOLS.has(legacyImport.importedName)),
    {
      code: 'dropdown.legacy-import',
      message:
        'Legacy dropdown import remains for second-pass verification. Remove it after confirming no legacy dropdown APIs need it.'
    }
  );
}

export function editDropdownImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const newImports = new Set<string>();
  const migratedLocalNames = new Set<string>();
  const legacyImports = getLegacyDropdownImports(context.sourceFile);
  const sourceNeedsDfDropdown = sourceFileNeedsComponentTemplate(context, componentUsesDfDropdown);
  const sourceNeedsLegacyDropdown = sourceFileNeedsComponentTemplate(context, componentUsesLegacyDropdown);

  if (sourceNeedsDfDropdown && !sourceNeedsLegacyDropdown) {
    edits.push(...editNgbDropdownReferences(context.sourceFile, legacyImports, newImports, migratedLocalNames));
  }

  edits.push(...editDropdownStandaloneImports(context, legacyImports, newImports));

  if (legacyImports.length === 0) {
    return edits;
  }

  edits.push(...editProgrammaticApiTodos(context, legacyImports, migratedLocalNames));
  edits.push(...editUnusedLegacyImportDeclarations(context, legacyImports, migratedLocalNames));
  edits.push(...editRemainingLegacyImportTodos(context, legacyImports));

  return edits;
}
