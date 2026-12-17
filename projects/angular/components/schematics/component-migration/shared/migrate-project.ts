import { Tree } from '@angular-devkit/schematics';
import * as ts from 'typescript';
import { canMigrateFile } from '../utils/typescript/compiler_host';
import { collectProjectResources, getWorkspaceRelativePath } from './project-resources';
import {
  ComponentMemberRequirement,
  ComponentMigrationDefinition,
  ComponentMigrationRunContext,
  StandaloneImportRequirement
} from './types';
import { TemplateEdit } from './template-edits';

export interface ComponentMigrationResult {
  analyzedSourceFiles: number;
  analyzedComponents: number;
  analyzedTemplates: number;
  analyzedStylesheets: number;
  changedTemplates: number;
  changedStylesheets: number;
  changes: number;
  changedFiles: string[];
  hasLegacyUsages: boolean;
}

function encodeInlineTemplate(content: string, quote: string): string {
  if (quote === '`') {
    return content;
  }
  const escaped = JSON.stringify(content).slice(1, -1);
  return quote === "'" ? escaped.replaceAll('\\"', '"').replaceAll("'", "\\'") : escaped;
}

const STRING_QUERY_FUNCTIONS = new Set(['ViewChild', 'ViewChildren', 'viewChild', 'viewChildren']);

function getQueriedReferenceNames(component: ts.ClassDeclaration): string[] {
  const names: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node)) {
      const callee = ts.isPropertyAccessExpression(node.expression) ? node.expression.expression : node.expression;
      const [selector] = node.arguments;
      if (
        ts.isIdentifier(callee) &&
        STRING_QUERY_FUNCTIONS.has(callee.text) &&
        selector &&
        ts.isStringLiteralLike(selector)
      ) {
        names.push(...selector.text.split(',').map((name) => name.trim()));
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(component);
  return names;
}

function addFileEdit(fileEdits: Map<string, TemplateEdit[]>, filePath: string, edit: TemplateEdit) {
  const edits = fileEdits.get(filePath) ?? [];
  edits.push(edit);
  fileEdits.set(filePath, edits);
}

function addStandaloneImportRequirements(
  standaloneImportsByComponent: Map<ts.ClassDeclaration, StandaloneImportRequirement[]>,
  component: ts.ClassDeclaration,
  requirements: StandaloneImportRequirement[]
) {
  const componentRequirements = standaloneImportsByComponent.get(component) ?? [];
  for (const requirement of requirements) {
    if (
      !componentRequirements.some(
        (existing) => existing.moduleName === requirement.moduleName && existing.symbolName === requirement.symbolName
      )
    ) {
      componentRequirements.push(requirement);
    }
  }
  standaloneImportsByComponent.set(component, componentRequirements);
}

function applyFileEdits(tree: Tree, fileEdits: Map<string, TemplateEdit[]>) {
  for (const [filePath, edits] of fileEdits) {
    const recorder = tree.beginUpdate(filePath);
    for (const edit of edits.sort((a, b) => b.start - a.start || b.end - a.end)) {
      recorder.remove(edit.start, edit.end - edit.start);
      recorder.insertRight(edit.start, edit.text);
    }
    tree.commitUpdate(recorder);
  }
}

export function createComponentMigrationRunContext(): ComponentMigrationRunContext {
  return {
    processedSourceFiles: new Set(),
    processedTemplateFiles: new Set(),
    processedStyleFiles: new Set(),
    migratedExternalTemplates: new Map(),
    changedFiles: new Set()
  };
}

export async function migrateProjectComponentTemplates(
  tree: Tree,
  projectName: string,
  migration: ComponentMigrationDefinition,
  runContext = createComponentMigrationRunContext()
): Promise<ComponentMigrationResult> {
  const { basePath, program, typeChecker, sourceResources, scannableStylesheets, globalStyleGraphPaths } =
    await collectProjectResources(tree, projectName, migration.migrateStyle !== undefined);
  const templatesBySourceFile = new Map<ts.SourceFile, Map<ts.ClassDeclaration, string[]>>();
  const standaloneImportsBySourceFile = new Map<
    ts.SourceFile,
    Map<ts.ClassDeclaration, StandaloneImportRequirement[]>
  >();
  const projectTemplatesByComponent = new Map<ts.ClassDeclaration, string[]>();
  const projectStandaloneImportsByComponent = new Map<ts.ClassDeclaration, StandaloneImportRequirement[]>();
  const componentMembersByComponent = new Map<ts.ClassDeclaration, ComponentMemberRequirement[]>();
  const reservedNamesByTemplate = new Map<string, Set<string>>();
  const queriedNamesByTemplate = new Map<string, Set<string>>();
  const legacyTemplateKeys = new Set<string>();
  for (const { sourceFile, templates } of sourceResources) {
    for (const template of templates) {
      if (migration.countLegacyTemplateUsages(template.content) === 0) {
        continue;
      }
      const key = template.inline
        ? `${getWorkspaceRelativePath(sourceFile.fileName)}:${template.start}`
        : template.filePath;
      legacyTemplateKeys.add(key);
      const names = reservedNamesByTemplate.get(key) ?? new Set<string>();
      const queriedNames = queriedNamesByTemplate.get(key) ?? new Set<string>();
      if (template.container) {
        for (const property of typeChecker.getTypeAtLocation(template.container).getProperties()) {
          names.add(property.name);
        }
        for (const name of getQueriedReferenceNames(template.container)) {
          queriedNames.add(name);
        }
      }
      reservedNamesByTemplate.set(key, names);
      queriedNamesByTemplate.set(key, queriedNames);
    }
  }
  const fileEdits = new Map<string, TemplateEdit[]>();
  const editableSourceFilePaths = new Set<string>();
  const analyzedComponents = new Set<ts.ClassDeclaration>();
  const analyzedTemplates = new Set<string>();
  const analyzedStylesheets = new Set<string>();
  const componentsByTemplateFilePath = new Map<string, Set<ts.ClassDeclaration>>();
  let analyzedSourceFiles = 0;
  let changedTemplates = 0;
  let changedStylesheets = 0;
  let changes = 0;
  let projectHasLegacyUsages = false;

  for (const { templates } of sourceResources) {
    for (const template of templates) {
      if (!template.container) {
        continue;
      }

      const components = componentsByTemplateFilePath.get(template.filePath) ?? new Set<ts.ClassDeclaration>();
      components.add(template.container);
      componentsByTemplateFilePath.set(template.filePath, components);
    }
  }

  for (const { sourceFile, templates: collectedTemplates } of sourceResources) {
    const sourceFilePath = getWorkspaceRelativePath(sourceFile.fileName);
    const sourceFileWasProcessed = runContext.processedSourceFiles.has(sourceFilePath);
    if (!sourceFileWasProcessed) {
      runContext.processedSourceFiles.add(sourceFilePath);
      editableSourceFilePaths.add(sourceFilePath);
      analyzedSourceFiles++;
    }

    const templatesByComponent = new Map<ts.ClassDeclaration, string[]>();
    const standaloneImportsByComponent = new Map<ts.ClassDeclaration, StandaloneImportRequirement[]>();
    templatesBySourceFile.set(sourceFile, templatesByComponent);
    standaloneImportsBySourceFile.set(sourceFile, standaloneImportsByComponent);

    for (const template of collectedTemplates) {
      if (!sourceFileWasProcessed) {
        analyzedTemplates.add(template.inline ? `${sourceFile.fileName}:${template.start}` : template.absFilePath);
      }
      if (!sourceFileWasProcessed && template.container) {
        analyzedComponents.add(template.container);
      }

      const templateKey = template.inline ? `${sourceFilePath}:${template.start}` : template.filePath;
      if (legacyTemplateKeys.has(templateKey)) {
        projectHasLegacyUsages = true;
      }
      const templateWasProcessed = runContext.processedTemplateFiles.has(templateKey);
      let migrationResult = template.inline ? undefined : runContext.migratedExternalTemplates.get(template.filePath);

      if (!migrationResult) {
        const components = template.inline
          ? template.container
            ? [template.container]
            : []
          : [...(componentsByTemplateFilePath.get(template.filePath) ?? [])];
        migrationResult = migration.migrateTemplate?.(template.content, {
          reservedMemberNames: reservedNamesByTemplate.get(templateKey) ?? new Set(),
          queriedReferenceNames: queriedNamesByTemplate.get(templateKey) ?? new Set(),
          typeChecker,
          components,
          inline: template.rawTemplateLiteral === true
        }) ?? {
          content: template.content,
          changes: 0
        };

        if (!template.inline) {
          runContext.migratedExternalTemplates.set(template.filePath, migrationResult);
        }
      }

      if (!templateWasProcessed) {
        runContext.processedTemplateFiles.add(templateKey);
      }

      if (!templateWasProcessed && migrationResult.content !== template.content) {
        addFileEdit(fileEdits, template.filePath, {
          start: template.start,
          end: template.end ?? template.start + template.content.length,
          text: template.inline
            ? encodeInlineTemplate(migrationResult.content, sourceFile.text[template.start - 1])
            : migrationResult.content
        });
        changedTemplates++;
        changes += migrationResult.changes;
      }

      if (template.container) {
        const members = componentMembersByComponent.get(template.container) ?? [];
        for (const member of migrationResult.componentMembers ?? []) {
          if (!members.some((existing) => existing.name === member.name)) {
            members.push(member);
          }
        }
        componentMembersByComponent.set(template.container, members);
        const templates = templatesByComponent.get(template.container) ?? [];
        templates.push(migrationResult.content);
        templatesByComponent.set(template.container, templates);
        projectTemplatesByComponent.set(template.container, templates);
        addStandaloneImportRequirements(
          standaloneImportsByComponent,
          template.container,
          migrationResult.standaloneImports ?? []
        );
        addStandaloneImportRequirements(
          projectStandaloneImportsByComponent,
          template.container,
          migrationResult.standaloneImports ?? []
        );
      }
    }
  }

  for (const sourceFile of program.getSourceFiles()) {
    if (!canMigrateFile(basePath, sourceFile, program)) {
      continue;
    }

    const sourceFilePath = getWorkspaceRelativePath(sourceFile.fileName);
    if (!runContext.processedSourceFiles.has(sourceFilePath)) {
      runContext.processedSourceFiles.add(sourceFilePath);
      analyzedSourceFiles++;
    }

    const projectSourceEdits =
      migration.migrateProjectSourceFile?.({
        sourceFile,
        typeChecker,
        templatesByComponent: templatesBySourceFile.get(sourceFile) ?? new Map(),
        projectTemplatesByComponent,
        standaloneImportsByComponent: standaloneImportsBySourceFile.get(sourceFile) ?? new Map(),
        projectStandaloneImportsByComponent,
        componentMembersByComponent
      }) ?? [];
    for (const edit of projectSourceEdits) {
      addFileEdit(fileEdits, sourceFilePath, edit);
    }
    changes += projectSourceEdits.length;

    if (!editableSourceFilePaths.has(sourceFilePath)) {
      continue;
    }

    const sourceEdits =
      migration.migrateSourceFile?.({
        sourceFile,
        typeChecker,
        templatesByComponent: templatesBySourceFile.get(sourceFile) ?? new Map(),
        projectTemplatesByComponent,
        standaloneImportsByComponent: standaloneImportsBySourceFile.get(sourceFile) ?? new Map(),
        projectStandaloneImportsByComponent,
        componentMembersByComponent
      }) ?? [];
    for (const edit of sourceEdits) {
      addFileEdit(fileEdits, sourceFilePath, edit);
    }
    changes += sourceEdits.length;
  }

  if (migration.migrateStyle) {
    for (const stylesheet of scannableStylesheets) {
      if (!projectHasLegacyUsages && !globalStyleGraphPaths.has(stylesheet.filePath)) {
        continue;
      }

      const stylesheetKey = stylesheet.inline ? `${stylesheet.filePath}:${stylesheet.start}` : stylesheet.filePath;
      if (runContext.processedStyleFiles.has(stylesheetKey)) {
        continue;
      }
      runContext.processedStyleFiles.add(stylesheetKey);
      analyzedStylesheets.add(stylesheetKey);

      const styleResult = migration.migrateStyle({
        content: stylesheet.content,
        filePath: stylesheet.filePath,
        inline: stylesheet.inline
      });
      if (styleResult.content === stylesheet.content) {
        continue;
      }

      addFileEdit(fileEdits, stylesheet.filePath, {
        start: stylesheet.start,
        end: stylesheet.start + stylesheet.content.length,
        text: styleResult.content
      });
      changedStylesheets++;
      changes += styleResult.changes;
    }
  }

  for (const filePath of fileEdits.keys()) {
    runContext.changedFiles.add(filePath);
  }
  applyFileEdits(tree, fileEdits);

  return {
    analyzedSourceFiles,
    analyzedComponents: analyzedComponents.size,
    analyzedTemplates: analyzedTemplates.size,
    analyzedStylesheets: analyzedStylesheets.size,
    changedTemplates,
    changedStylesheets,
    changes,
    changedFiles: [...fileEdits.keys()],
    hasLegacyUsages: projectHasLegacyUsages
  };
}
