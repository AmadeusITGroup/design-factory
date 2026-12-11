import * as ts from 'typescript';
import {
  findComponentImportsArray,
  findComponentMetadata,
  findDecoratorImportsArrays,
  findNgModuleDeclarationsArray,
  findNgModuleImportsArray,
  findNgModuleMetadata,
  getNgModuleClasses,
  isExplicitlyNonStandaloneComponent,
  resolveClassDeclaration
} from './angular-component';
import { moduleDeclaresComponentTemplate } from './component-context';
import { addNamedImports, editArrayIdentifierImports, editListElements, removeNamedImports } from './import-edits';
import { editSourceTodo, MigrationTodo } from './todo-comments';
import { TemplateEdit } from './template-edits';
import { ComponentMigrationSourceContext, StandaloneImportRequirement } from './types';

export interface ComponentNamedImport {
  importedName: string;
  localName: string;
  moduleName: string;
}

interface ReplacementResult {
  scopeName: string;
  importName: string;
}

export interface ComponentScopeImportOptions {
  context: ComponentMigrationSourceContext;
  newImport: {
    moduleName: string;
    symbolName: string;
  };
  componentNeedsNewImport: (templates: string[]) => boolean;
  componentKeepsLegacyScope?: (templates: string[]) => boolean;
  legacyImports: ComponentNamedImport[];
  legacyScopeImportedNames?: Iterable<string>;
  cleanupScopeImportedNames?: Iterable<string>;
  getReplacement?: (legacyImport: ComponentNamedImport) => ReplacementResult;
  indirectComponentImportsTodo?: MigrationTodo;
  addTopLevelImport?: boolean;
  /** Further symbols of the same entry point that a scope needs when `needsImport` accepts its templates. */
  additionalNewImports?: { symbolName: string; needsImport: (templates: string[]) => boolean }[];
}

export interface ComponentScopeImportEdits {
  edits: TemplateEdit[];
  newImports: Set<string>;
}

export interface StandaloneComponentImportOptions {
  additionalTopLevelImports?: Iterable<string>;
  indirectComponentImportsTodo?: MigrationTodo;
  legacyImports?: ComponentNamedImport[];
  legacyScopeImportedNames?: Iterable<string>;
  componentKeepsLegacyScope?: (templates: string[]) => boolean;
}

function toSet(values: Iterable<string> | undefined): Set<string> {
  return new Set(values ?? []);
}

function getNamedBindings(statement: ts.ImportDeclaration): ts.NamedImports | null {
  const namedBindings = statement.importClause?.namedBindings;
  return namedBindings && ts.isNamedImports(namedBindings) ? namedBindings : null;
}

export function getComponentNamedImports(
  sourceFile: ts.SourceFile,
  moduleNames: Iterable<string>,
  importedNames?: Iterable<string>
): ComponentNamedImport[] {
  const modules = toSet(moduleNames);
  const names = importedNames ? toSet(importedNames) : null;
  const imports: ComponentNamedImport[] = [];

  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !modules.has(statement.moduleSpecifier.text)
    ) {
      continue;
    }

    for (const element of getNamedBindings(statement)?.elements ?? []) {
      const importedName = element.propertyName?.text ?? element.name.text;
      if (!names || names.has(importedName)) {
        imports.push({
          importedName,
          localName: element.name.text,
          moduleName: statement.moduleSpecifier.text
        });
      }
    }
  }

  return imports;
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

function componentHasImportsProperty(sourceFile: ts.SourceFile, component: ts.ClassDeclaration): boolean {
  return !!findComponentImportsProperty(sourceFile, component);
}

function editNewComponentImportsProperty(
  component: ts.ClassDeclaration,
  _sourceFile: ts.SourceFile,
  symbolName: string
): TemplateEdit[] {
  const metadata = findComponentMetadata(component);
  const lastProperty = metadata?.properties[metadata.properties.length - 1];
  if (!lastProperty) {
    return [];
  }

  return [{ start: lastProperty.getEnd(), end: lastProperty.getEnd(), text: `,\n  imports: [${symbolName}]` }];
}

function editNewNgModuleImportsProperty(
  moduleClass: ts.ClassDeclaration,
  _sourceFile: ts.SourceFile,
  symbolName: string
): TemplateEdit[] {
  const metadata = findNgModuleMetadata(moduleClass);
  const lastProperty = metadata?.properties[metadata.properties.length - 1];
  if (!lastProperty) {
    return [];
  }

  return [{ start: lastProperty.getEnd(), end: lastProperty.getEnd(), text: `,\n  imports: [${symbolName}]` }];
}

function isDeclaredInSourceNgModule(context: ComponentMigrationSourceContext, component: ts.ClassDeclaration): boolean {
  return getNgModuleClasses(context.sourceFile).some((moduleClass) => {
    const declarations = findNgModuleDeclarationsArray(moduleClass);
    return declarations?.elements.some(
      (element) => resolveClassDeclaration(context.typeChecker, element) === component
    );
  });
}

function getDuplicateIdentifierElements(importsArray: ts.ArrayLiteralExpression) {
  const seenIdentifiers = new Set<string>();
  const duplicateElements: ts.Identifier[] = [];

  for (const element of importsArray.elements) {
    if (!ts.isIdentifier(element)) {
      continue;
    }

    if (seenIdentifiers.has(element.text)) {
      duplicateElements.push(element);
    } else {
      seenIdentifiers.add(element.text);
    }
  }

  return duplicateElements;
}

function renderArrayElements(
  sourceFile: ts.SourceFile,
  importsArray: ts.ArrayLiteralExpression,
  elements: string[]
): string {
  const content = sourceFile.text.slice(importsArray.getStart(sourceFile) + 1, importsArray.getEnd() - 1);
  if (!content.includes('\n')) {
    return elements.join(', ');
  }

  const elementIndent = content.match(/\n(\s*)\S/)?.[1] ?? '  ';
  const closingIndent = content.match(/\n(\s*)$/)?.[1] ?? '';
  return elements.length > 0 ? `\n${elementIndent}${elements.join(`,\n${elementIndent}`)}\n${closingIndent}` : '';
}

function editArrayIdentifierImportsWithCleanup(
  sourceFile: ts.SourceFile,
  importsArray: ts.ArrayLiteralExpression,
  symbolNames: string[],
  removableElements: ts.Identifier[]
): TemplateEdit[] {
  if (removableElements.length === 0) {
    return editArrayIdentifierImports(sourceFile, importsArray, symbolNames);
  }

  const removableIndexes = new Set(removableElements.map((element) => importsArray.elements.indexOf(element)));
  const existingElements = importsArray.elements
    .filter((_element, index) => !removableIndexes.has(index))
    .map((element) => element.getText(sourceFile));
  const existingIdentifiers = new Set(
    importsArray.elements.flatMap((element, index) =>
      !removableIndexes.has(index) && ts.isIdentifier(element) ? [element.text] : []
    )
  );
  const missingSymbols = symbolNames.filter((symbolName) => !existingIdentifiers.has(symbolName));

  return [
    {
      start: importsArray.getStart(sourceFile) + 1,
      end: importsArray.getEnd() - 1,
      text: renderArrayElements(sourceFile, importsArray, [...existingElements, ...missingSymbols])
    }
  ];
}

function uniqueElements<T extends ts.Node>(elements: T[]) {
  return elements.filter((element, index) => elements.indexOf(element) === index);
}

function getLegacyScopeElements(
  importsArray: ts.ArrayLiteralExpression,
  legacyImports: ComponentNamedImport[],
  importedNames: Set<string>
): ts.Identifier[] {
  const legacyLocalNames = new Set(
    legacyImports
      .filter((legacyImport) => importedNames.has(legacyImport.importedName))
      .map(({ localName }) => localName)
  );
  return importsArray.elements.filter(
    (element): element is ts.Identifier => ts.isIdentifier(element) && legacyLocalNames.has(element.text)
  );
}

function editScopeImportsArray(
  sourceFile: ts.SourceFile,
  importsArray: ts.ArrayLiteralExpression,
  options: ComponentScopeImportOptions,
  needsNewImport: boolean,
  keepsLegacyScope: boolean,
  newImports: Set<string>,
  additionalSymbols: string[] = []
): TemplateEdit[] {
  const legacyScopeImportedNames = toSet(options.legacyScopeImportedNames);
  const cleanupScopeImportedNames = toSet(options.cleanupScopeImportedNames);
  const identifiers = importsArray.elements.filter(ts.isIdentifier);
  const hasNewSymbol = identifiers.some((element) => element.text === options.newImport.symbolName);
  const legacyElements = keepsLegacyScope
    ? []
    : getLegacyScopeElements(importsArray, options.legacyImports, legacyScopeImportedNames);
  const cleanupElements = getLegacyScopeElements(importsArray, options.legacyImports, cleanupScopeImportedNames);
  const duplicateElements = getDuplicateIdentifierElements(importsArray);
  const removableElements = uniqueElements([...legacyElements, ...cleanupElements, ...duplicateElements]);

  if (!needsNewImport) {
    return editListElements(importsArray, removableElements, sourceFile);
  }

  const missingAdditionalSymbols = additionalSymbols.filter(
    (symbolName) => !identifiers.some((element) => element.text === symbolName)
  );
  for (const symbolName of missingAdditionalSymbols) {
    newImports.add(symbolName);
  }

  if (hasNewSymbol) {
    return missingAdditionalSymbols.length > 0
      ? editArrayIdentifierImportsWithCleanup(sourceFile, importsArray, missingAdditionalSymbols, removableElements)
      : editListElements(importsArray, removableElements, sourceFile);
  }

  const replaceableElement = legacyElements[0];
  if (replaceableElement) {
    const legacyImport = options.legacyImports.find((candidate) => candidate.localName === replaceableElement.text);
    const replacement = legacyImport
      ? (options.getReplacement?.(legacyImport) ?? {
          scopeName: options.newImport.symbolName,
          importName: options.newImport.symbolName
        })
      : { scopeName: options.newImport.symbolName, importName: options.newImport.symbolName };
    const [first, ...rest] = removableElements;
    newImports.add(replacement.importName);
    return [
      {
        start: first.getStart(sourceFile),
        end: first.getEnd(),
        text: [replacement.scopeName, ...missingAdditionalSymbols].join(', ')
      },
      ...editListElements(importsArray, rest, sourceFile)
    ];
  }

  newImports.add(options.newImport.symbolName);
  return [
    ...editListElements(importsArray, removableElements, sourceFile),
    ...editArrayIdentifierImports(sourceFile, importsArray, [options.newImport.symbolName, ...missingAdditionalSymbols])
  ];
}

function getAdditionalSymbols(
  options: ComponentScopeImportOptions,
  templatesOf: (needs: (t: string[]) => boolean) => boolean
) {
  return (options.additionalNewImports ?? [])
    .filter((additional) => templatesOf(additional.needsImport))
    .map((additional) => additional.symbolName);
}

export function editComponentScopeImports(options: ComponentScopeImportOptions): ComponentScopeImportEdits {
  const { context } = options;
  const edits: TemplateEdit[] = [];
  const newImports = new Set<string>();

  for (const [component, templates] of context.templatesByComponent) {
    const needsNewImport = options.componentNeedsNewImport(templates);
    const keepsLegacyScope = options.componentKeepsLegacyScope?.(templates) ?? false;

    if ((!needsNewImport && !options.cleanupScopeImportedNames) || isExplicitlyNonStandaloneComponent(component)) {
      continue;
    }

    const additionalSymbols = getAdditionalSymbols(options, (needs) => needs(templates));
    const importsArray = findComponentImportsArray(component);
    if (importsArray) {
      edits.push(
        ...editScopeImportsArray(
          context.sourceFile,
          importsArray,
          options,
          needsNewImport,
          keepsLegacyScope,
          newImports,
          additionalSymbols
        )
      );
    } else if (
      needsNewImport &&
      !componentHasImportsProperty(context.sourceFile, component) &&
      !isDeclaredInSourceNgModule(context, component)
    ) {
      edits.push(
        ...editNewComponentImportsProperty(
          component,
          context.sourceFile,
          [options.newImport.symbolName, ...additionalSymbols].join(', ')
        )
      );
      newImports.add(options.newImport.symbolName);
      additionalSymbols.forEach((symbolName) => newImports.add(symbolName));
    } else if (needsNewImport && options.indirectComponentImportsTodo) {
      const importsProperty = findComponentImportsProperty(context.sourceFile, component);
      if (importsProperty && !ts.isArrayLiteralExpression(importsProperty.initializer)) {
        const edit = editSourceTodo(context.sourceFile, importsProperty, options.indirectComponentImportsTodo);
        if (edit) {
          edits.push(edit);
        }
      }
    }
  }

  for (const moduleClass of getNgModuleClasses(context.sourceFile)) {
    const needsNewImport = moduleDeclaresComponentTemplate(context, moduleClass, options.componentNeedsNewImport);
    const keepsLegacyScope = options.componentKeepsLegacyScope
      ? moduleDeclaresComponentTemplate(context, moduleClass, options.componentKeepsLegacyScope)
      : false;

    if (!needsNewImport && !options.cleanupScopeImportedNames) {
      continue;
    }

    const additionalSymbols = getAdditionalSymbols(options, (needs) =>
      moduleDeclaresComponentTemplate(context, moduleClass, needs)
    );
    const importsArray = findNgModuleImportsArray(moduleClass);
    if (importsArray) {
      edits.push(
        ...editScopeImportsArray(
          context.sourceFile,
          importsArray,
          options,
          needsNewImport,
          keepsLegacyScope,
          newImports,
          additionalSymbols
        )
      );
    } else if (needsNewImport) {
      edits.push(
        ...editNewNgModuleImportsProperty(
          moduleClass,
          context.sourceFile,
          [options.newImport.symbolName, ...additionalSymbols].join(', ')
        )
      );
      newImports.add(options.newImport.symbolName);
      additionalSymbols.forEach((symbolName) => newImports.add(symbolName));
    }
  }

  if (newImports.size > 0 && options.addTopLevelImport !== false) {
    edits.push(...addNamedImports(context.sourceFile, options.newImport.moduleName, [...newImports]));
  }

  return { edits, newImports };
}

function getSortedSymbolNames(requirements: StandaloneImportRequirement[]): string[] {
  return [...new Set(requirements.map((requirement) => requirement.symbolName))].sort();
}

function getSortedSymbolNamesByModule(requirements: StandaloneImportRequirement[], moduleNames: Set<string>): string[] {
  return [...moduleNames].flatMap((moduleName) =>
    getSortedSymbolNames(requirements.filter((requirement) => requirement.moduleName === moduleName))
  );
}

function editComponentStandaloneImports(
  context: ComponentMigrationSourceContext,
  component: ts.ClassDeclaration,
  symbolNames: string[],
  templates: string[],
  options: StandaloneComponentImportOptions
): { edits: TemplateEdit[]; addsScopeImport: boolean } {
  if (isExplicitlyNonStandaloneComponent(component)) {
    return { edits: [], addsScopeImport: false };
  }

  const importsArray = findComponentImportsArray(component);
  if (importsArray) {
    const keepsLegacyScope = options.componentKeepsLegacyScope?.(templates) ?? false;
    const removableElements = keepsLegacyScope
      ? []
      : getLegacyScopeElements(importsArray, options.legacyImports ?? [], toSet(options.legacyScopeImportedNames));
    return {
      edits: editArrayIdentifierImportsWithCleanup(context.sourceFile, importsArray, symbolNames, removableElements),
      addsScopeImport: true
    };
  }

  if (componentHasImportsProperty(context.sourceFile, component)) {
    const indirectComponentImportsTodo = options.indirectComponentImportsTodo;
    if (!indirectComponentImportsTodo) {
      return { edits: [], addsScopeImport: false };
    }

    const importsProperty = findComponentImportsProperty(context.sourceFile, component);
    const edit =
      importsProperty && !ts.isArrayLiteralExpression(importsProperty.initializer)
        ? editSourceTodo(context.sourceFile, importsProperty, indirectComponentImportsTodo)
        : null;
    return { edits: edit ? [edit] : [], addsScopeImport: false };
  }

  if (isDeclaredInSourceNgModule(context, component)) {
    return { edits: [], addsScopeImport: false };
  }

  return {
    edits: editNewComponentImportsProperty(component, context.sourceFile, symbolNames.join(', ')),
    addsScopeImport: true
  };
}

function editNgModuleStandaloneImports(
  context: ComponentMigrationSourceContext,
  moduleClass: ts.ClassDeclaration,
  symbolNames: string[],
  options: StandaloneComponentImportOptions
): { edits: TemplateEdit[]; addsScopeImport: boolean } {
  const importsArray = findNgModuleImportsArray(moduleClass);
  if (importsArray) {
    const keepsLegacyScope = options.componentKeepsLegacyScope
      ? moduleDeclaresComponentTemplate(context, moduleClass, options.componentKeepsLegacyScope)
      : false;
    const removableElements = keepsLegacyScope
      ? []
      : getLegacyScopeElements(importsArray, options.legacyImports ?? [], toSet(options.legacyScopeImportedNames));
    return {
      edits: editArrayIdentifierImportsWithCleanup(context.sourceFile, importsArray, symbolNames, removableElements),
      addsScopeImport: true
    };
  }

  return {
    edits: editNewNgModuleImportsProperty(moduleClass, context.sourceFile, symbolNames.join(', ')),
    addsScopeImport: true
  };
}

export function editStandaloneComponentImports(
  context: ComponentMigrationSourceContext,
  moduleNamesOrName: string | Iterable<string>,
  optionsOrTodo?: MigrationTodo | StandaloneComponentImportOptions
): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  const fileRequirements: StandaloneImportRequirement[] = [];
  const moduleNames = toSet(typeof moduleNamesOrName === 'string' ? [moduleNamesOrName] : moduleNamesOrName);
  const options: StandaloneComponentImportOptions =
    optionsOrTodo && 'code' in optionsOrTodo ? { indirectComponentImportsTodo: optionsOrTodo } : (optionsOrTodo ?? {});

  for (const [component, requirements] of context.standaloneImportsByComponent) {
    const moduleRequirements = requirements.filter((requirement) => moduleNames.has(requirement.moduleName));
    if (moduleRequirements.length === 0) {
      continue;
    }

    const componentImportEdits = editComponentStandaloneImports(
      context,
      component,
      getSortedSymbolNamesByModule(moduleRequirements, moduleNames),
      context.templatesByComponent.get(component) ?? [],
      options
    );
    if (componentImportEdits.edits.length > 0) {
      if (componentImportEdits.addsScopeImport) {
        fileRequirements.push(...moduleRequirements);
      }
      edits.push(...componentImportEdits.edits);
    }
  }

  for (const moduleClass of getNgModuleClasses(context.sourceFile)) {
    const declarationsArray = findNgModuleDeclarationsArray(moduleClass);
    if (!declarationsArray) {
      continue;
    }

    const moduleRequirements = declarationsArray.elements
      .flatMap((element) => {
        const component = resolveClassDeclaration(context.typeChecker, element);
        return component ? (context.projectStandaloneImportsByComponent.get(component) ?? []) : [];
      })
      .filter((requirement) => moduleNames.has(requirement.moduleName));

    if (moduleRequirements.length === 0) {
      continue;
    }

    const moduleImportEdits = editNgModuleStandaloneImports(
      context,
      moduleClass,
      getSortedSymbolNamesByModule(moduleRequirements, moduleNames),
      options
    );
    if (moduleImportEdits.edits.length > 0) {
      if (moduleImportEdits.addsScopeImport) {
        fileRequirements.push(...moduleRequirements);
      }
      edits.push(...moduleImportEdits.edits);
    }
  }

  for (const moduleName of moduleNames) {
    const moduleRequirements = fileRequirements.filter((requirement) => requirement.moduleName === moduleName);
    const symbolNames = [
      ...getSortedSymbolNames(moduleRequirements),
      ...(moduleNames.size === 1 ? (options.additionalTopLevelImports ?? []) : [])
    ];
    if (symbolNames.length > 0) {
      edits.push(...addNamedImports(context.sourceFile, moduleName, symbolNames));
    }
  }

  return edits;
}

/**
 * Adds requirements from several package entry points with one edit per Angular scope.
 *
 * Individual package passes can target the same standalone component or NgModule imports array.
 * Combining requirements before editing prevents overlapping insertions in that array.
 */
export function editStandaloneComponentImportsForModules(
  context: ComponentMigrationSourceContext,
  moduleNames: Iterable<string>,
  optionsOrTodo?: MigrationTodo | StandaloneComponentImportOptions
): TemplateEdit[] {
  const modules = toSet(moduleNames);
  const edits: TemplateEdit[] = [];
  const fileRequirements: StandaloneImportRequirement[] = [];
  const options: StandaloneComponentImportOptions =
    optionsOrTodo && 'code' in optionsOrTodo ? { indirectComponentImportsTodo: optionsOrTodo } : (optionsOrTodo ?? {});

  for (const [component, requirements] of context.standaloneImportsByComponent) {
    const moduleRequirements = requirements.filter((requirement) => modules.has(requirement.moduleName));
    if (moduleRequirements.length === 0) {
      continue;
    }

    const componentImportEdits = editComponentStandaloneImports(
      context,
      component,
      getSortedSymbolNames(moduleRequirements),
      context.templatesByComponent.get(component) ?? [],
      options
    );
    if (componentImportEdits.edits.length > 0) {
      if (componentImportEdits.addsScopeImport) {
        fileRequirements.push(...moduleRequirements);
      }
      edits.push(...componentImportEdits.edits);
    }
  }

  for (const moduleClass of getNgModuleClasses(context.sourceFile)) {
    const declarationsArray = findNgModuleDeclarationsArray(moduleClass);
    if (!declarationsArray) {
      continue;
    }

    const moduleRequirements = declarationsArray.elements
      .flatMap((element) => {
        const component = resolveClassDeclaration(context.typeChecker, element);
        return component ? (context.projectStandaloneImportsByComponent.get(component) ?? []) : [];
      })
      .filter((requirement) => modules.has(requirement.moduleName));
    if (moduleRequirements.length === 0) {
      continue;
    }

    const moduleImportEdits = editNgModuleStandaloneImports(
      context,
      moduleClass,
      getSortedSymbolNames(moduleRequirements),
      options
    );
    if (moduleImportEdits.edits.length > 0) {
      if (moduleImportEdits.addsScopeImport) {
        fileRequirements.push(...moduleRequirements);
      }
      edits.push(...moduleImportEdits.edits);
    }
  }

  for (const moduleName of modules) {
    const symbolNames = getSortedSymbolNames(
      fileRequirements.filter((requirement) => requirement.moduleName === moduleName)
    );
    edits.push(...addNamedImports(context.sourceFile, moduleName, symbolNames));
  }

  return edits;
}

function getSkippedRanges(sourceFile: ts.SourceFile): Array<{ start: number; end: number }> {
  const importDeclarationRanges = sourceFile.statements.flatMap((statement) =>
    ts.isImportDeclaration(statement) ? [{ start: statement.getFullStart(), end: statement.getEnd() }] : []
  );
  const decoratorImportsArrayRanges = findDecoratorImportsArrays(sourceFile).map((importsArray) => ({
    start: importsArray.getStart(sourceFile),
    end: importsArray.getEnd()
  }));
  return [...importDeclarationRanges, ...decoratorImportsArrayRanges];
}

export interface IdentifierReference {
  name: string;
  start: number;
  end: number;
}

export function findIdentifierReferencesOutsideImports(
  sourceFile: ts.SourceFile,
  symbolNames: Iterable<string>
): IdentifierReference[] {
  const skippedRanges = getSkippedRanges(sourceFile);
  const names = toSet(symbolNames);
  const references: IdentifierReference[] = [];
  const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.Standard, sourceFile.text);
  let token = scanner.scan();

  while (token !== ts.SyntaxKind.EndOfFileToken) {
    const start = scanner.getTokenStart();
    const end = scanner.getTokenEnd();
    if (
      token === ts.SyntaxKind.Identifier &&
      names.has(scanner.getTokenText()) &&
      !skippedRanges.some((range) => start >= range.start && end <= range.end)
    ) {
      references.push({ name: scanner.getTokenText(), start, end });
    }

    token = scanner.scan();
  }

  return references;
}

export function hasIdentifierReferenceOutsideImports(sourceFile: ts.SourceFile, symbolName: string): boolean {
  return findIdentifierReferencesOutsideImports(sourceFile, [symbolName]).length > 0;
}

export function editRemovableLegacyImports(
  sourceFile: ts.SourceFile,
  moduleNames: Iterable<string>,
  legacyImports: ComponentNamedImport[],
  shouldRemove: (legacyImport: ComponentNamedImport) => boolean
): TemplateEdit[] {
  const removableImports = legacyImports
    .filter((legacyImport) => shouldRemove(legacyImport))
    .filter((legacyImport) => !hasIdentifierReferenceOutsideImports(sourceFile, legacyImport.localName))
    .map((legacyImport) => legacyImport.importedName);

  return removeNamedImports(sourceFile, moduleNames, removableImports);
}

export function editLegacyImportTodos(
  sourceFile: ts.SourceFile,
  moduleNames: Iterable<string>,
  shouldAddTodo: (legacyImport: ComponentNamedImport) => boolean,
  todo: MigrationTodo
): TemplateEdit[] {
  const modules = toSet(moduleNames);
  const edits: TemplateEdit[] = [];

  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !modules.has(statement.moduleSpecifier.text)
    ) {
      continue;
    }

    const moduleName = statement.moduleSpecifier.text;
    const imports = getNamedBindings(statement)?.elements.map((element) => ({
      importedName: element.propertyName?.text ?? element.name.text,
      localName: element.name.text,
      moduleName
    }));

    if (!imports?.some(shouldAddTodo)) {
      continue;
    }

    const edit = editSourceTodo(sourceFile, statement, todo);
    if (edit) {
      edits.push(edit);
    }
  }

  return edits;
}
