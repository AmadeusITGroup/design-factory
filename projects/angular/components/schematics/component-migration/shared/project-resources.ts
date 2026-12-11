import { normalize } from '@angular-devkit/core';
import { SchematicsException, Tree } from '@angular-devkit/schematics';
import { posix } from 'path';
import * as ts from 'typescript';
import { ComponentResourceCollector, ResolvedResource } from '../utils/component-resource-collector';
import { canMigrateFile, createMigrationProgram } from '../utils/typescript/compiler_host';
import { getMigrationWorkspace, MigrationProjectConfig } from './migration-workspace';
import { isScannableStylesheetPath, resolveLocalStylesheetImports } from './stylesheet-dependencies';

export interface ProjectSourceResources {
  sourceFile: ts.SourceFile;
  templates: ResolvedResource[];
  componentStylesheets: ResolvedResource[];
}

export interface ProjectResourceCollection {
  basePath: string;
  program: ts.Program;
  typeChecker: ts.TypeChecker;
  sourceResources: ProjectSourceResources[];
  scannableStylesheets: ResolvedResource[];
  globalStyleGraphPaths: Set<string>;
}

interface CollectedStylesheets {
  scannableStylesheets: ResolvedResource[];
  globalStyleGraphPaths: Set<string>;
}

interface QueuedStylesheet {
  resource: ResolvedResource;
  global: boolean;
}

function collectProjectSourceFiles(tree: Tree, sourceRoot: string): string[] {
  const ignoredDirectories = new Set(['.angular', '.git', '.nx', 'coverage', 'dist', 'node_modules']);
  const files: string[] = [];
  const visitDirectory = (directoryPath: string) => {
    const directory = tree.getDir(directoryPath);
    for (const fileName of directory.subfiles) {
      if (fileName.endsWith('.ts') && !/\.(d|spec|test|ngfactory|ngstyle|ngtypecheck)\.ts$/.test(fileName)) {
        files.push(posix.resolve(process.cwd(), directoryPath, fileName));
      }
    }
    for (const subdirectory of directory.subdirs) {
      if (!ignoredDirectories.has(subdirectory)) {
        visitDirectory(posix.join(directoryPath, subdirectory));
      }
    }
  };
  visitDirectory(sourceRoot);
  return files;
}

export function getWorkspaceRelativePath(fileName: string): string {
  const absFilePath = normalize(posix.resolve('/', normalize(fileName)));
  return posix.relative(normalize(process.cwd()), absFilePath);
}

function collectSourceResources(
  tree: Tree,
  sourceFile: ts.SourceFile,
  typeChecker: ts.TypeChecker
): Omit<ProjectSourceResources, 'sourceFile'> {
  const resourceCollector = new ComponentResourceCollector(typeChecker, tree);

  const visitNode = (node: ts.Node) => {
    ts.forEachChild(node, visitNode);
    resourceCollector.visitNode(node);
  };

  visitNode(sourceFile);
  return {
    templates: resourceCollector.resolvedTemplates,
    componentStylesheets: resourceCollector.resolvedStylesheets
  };
}

function toWorkspaceRelativePath(filePath: string): string {
  return normalize(filePath).toString().replace(/^\/+/, '');
}

function resolveStylesheet(tree: Tree, filePath: string): ResolvedResource | null {
  const workspacePath = toWorkspaceRelativePath(filePath);
  if (!tree.exists(workspacePath)) {
    return null;
  }

  const content = tree.readText(workspacePath).replace(/\uFEFF/g, '');
  if (!content) {
    return null;
  }

  return {
    filePath: workspacePath,
    absFilePath: normalize(posix.resolve(normalize(process.cwd()), workspacePath)),
    container: null,
    content,
    inline: false,
    start: 0
  };
}

function collectProjectStylesheets(
  tree: Tree,
  project: MigrationProjectConfig,
  componentStylesheets: ResolvedResource[]
): CollectedStylesheets {
  const externalStylesheets = new Map<string, ResolvedResource>();
  const inlineStylesheets = componentStylesheets.filter((stylesheet) => stylesheet.inline);
  const queue: QueuedStylesheet[] = [];
  const globalStyleGraphPaths = new Set<string>();
  const processedStates = new Set<string>();

  const queueStylesheet = (resource: ResolvedResource, global: boolean) => {
    if (!resource.inline && !externalStylesheets.has(resource.filePath)) {
      externalStylesheets.set(resource.filePath, resource);
    }
    queue.push({ resource, global });
  };

  for (const stylesheet of componentStylesheets) {
    if (stylesheet.inline || isScannableStylesheetPath(stylesheet.filePath)) {
      queueStylesheet(stylesheet, false);
    }
  }

  for (const configuredPath of project.globalStylePaths) {
    const workspacePath = toWorkspaceRelativePath(configuredPath);
    const stylesheet = isScannableStylesheetPath(workspacePath) ? resolveStylesheet(tree, workspacePath) : null;
    if (stylesheet) {
      queueStylesheet(stylesheet, true);
    }
  }

  while (queue.length > 0) {
    const current = queue.shift()!;
    const resourceKey = current.resource.inline
      ? `${current.resource.filePath}:${current.resource.start}`
      : current.resource.filePath;
    const stateKey = `${resourceKey}:${current.global ? 'global' : 'local'}`;
    if (processedStates.has(stateKey)) {
      continue;
    }
    processedStates.add(stateKey);

    if (current.global && !current.resource.inline) {
      globalStyleGraphPaths.add(current.resource.filePath);
    }

    for (const importedPath of resolveLocalStylesheetImports(
      tree,
      current.resource.filePath,
      current.resource.content,
      project.sassIncludePaths
    )) {
      const importedStylesheet = externalStylesheets.get(importedPath) ?? resolveStylesheet(tree, importedPath);
      if (importedStylesheet) {
        queueStylesheet(importedStylesheet, current.global);
      }
    }
  }

  return {
    scannableStylesheets: [...inlineStylesheets, ...externalStylesheets.values()],
    globalStyleGraphPaths
  };
}

export async function collectProjectResources(
  tree: Tree,
  projectName: string,
  collectStylesheets = false
): Promise<ProjectResourceCollection> {
  const workspace = await getMigrationWorkspace(tree);
  const project = workspace.projects.get(projectName);
  if (!project?.sourceTsconfigPath || !tree.exists(project.sourceTsconfigPath)) {
    throw new SchematicsException(`Could not find a TypeScript configuration for project "${projectName}".`);
  }

  const basePath = process.cwd();
  // Include components behind unresolved or computed lazy imports as program roots.
  const program = createMigrationProgram(
    tree,
    project.sourceTsconfigPath,
    basePath,
    undefined,
    collectProjectSourceFiles(tree, project.sourceRoot)
  );
  const typeChecker = program.getTypeChecker();
  const sourceResources = program
    .getSourceFiles()
    .filter((sourceFile) => canMigrateFile(basePath, sourceFile, program))
    .map((sourceFile) => ({
      sourceFile,
      ...collectSourceResources(tree, sourceFile, typeChecker)
    }));
  const componentStylesheets = sourceResources.flatMap(({ componentStylesheets }) => componentStylesheets);
  const collectedStylesheets = collectStylesheets
    ? collectProjectStylesheets(tree, project, componentStylesheets)
    : { scannableStylesheets: [], globalStyleGraphPaths: new Set<string>() };

  return {
    basePath,
    program,
    typeChecker,
    sourceResources,
    scannableStylesheets: collectedStylesheets.scannableStylesheets,
    globalStyleGraphPaths: collectedStylesheets.globalStyleGraphPaths
  };
}
