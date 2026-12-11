import { normalize } from '@angular-devkit/core';
import { SchematicsException, Tree } from '@angular-devkit/schematics';
import { allTargetOptions, getWorkspace } from '@schematics/angular/utility/workspace';
import { posix } from 'path';

export interface MigrationProjectConfig {
  name: string;
  sourceRoot: string;
  sourceTsconfigPath: string | null;
  tsconfigSelectionWarning: string | null;
  globalStylePaths: string[];
  sassIncludePaths: string[];
}

export interface MigrationWorkspaceConfig {
  projects: Map<string, MigrationProjectConfig>;
}

const NX_DISCOVERY_IGNORED_DIRECTORIES = new Set(['.angular', '.git', '.nx', 'coverage', 'dist', 'node_modules']);

interface MigrationTargetOptions {
  name: string;
  defaultConfiguration: string | null;
  options: Array<{
    configuration: string | null;
    value: Record<string, unknown>;
  }>;
}

interface TsconfigCandidate {
  configuration: string | null;
  path: string;
}

function toWorkspacePath(filePath: string): string {
  return normalize(filePath).toString().replace(/^\/+/, '');
}

function getStylePath(style: unknown): string | null {
  if (typeof style === 'string') {
    return style;
  }
  if (!isRecord(style)) {
    return null;
  }

  const input = style['input'];
  return typeof input === 'string' ? input : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function selectSourceTsconfig(
  tree: Tree,
  projectName: string,
  targets: MigrationTargetOptions[]
): Pick<MigrationProjectConfig, 'sourceTsconfigPath' | 'tsconfigSelectionWarning'> {
  const targetsWithTsconfigs = targets
    .map((target) => ({
      target,
      candidates: target.options
        .map(({ configuration, value }): TsconfigCandidate | null => {
          const tsconfigPath = value['tsConfig'];
          if (typeof tsconfigPath !== 'string') {
            return null;
          }

          const path = toWorkspacePath(tsconfigPath);
          return tree.exists(path) ? { configuration, path } : null;
        })
        .filter((candidate): candidate is TsconfigCandidate => candidate !== null)
    }))
    .filter(({ candidates }) => candidates.length > 0);
  const selectedTarget = targetsWithTsconfigs.find(({ target }) => target.name === 'build') ?? targetsWithTsconfigs[0];
  if (!selectedTarget) {
    return { sourceTsconfigPath: null, tsconfigSelectionWarning: null };
  }

  const preferredCandidate =
    selectedTarget.candidates.find(({ configuration }) => configuration === null) ??
    selectedTarget.candidates.find(({ configuration }) => configuration === selectedTarget.target.defaultConfiguration);
  const selectedCandidate = preferredCandidate ?? selectedTarget.candidates[0];
  const configuration = selectedCandidate.configuration ? ` configuration "${selectedCandidate.configuration}"` : '';

  return {
    sourceTsconfigPath: selectedCandidate.path,
    tsconfigSelectionWarning:
      !preferredCandidate && selectedTarget.candidates.length > 1
        ? `Project "${projectName}" has multiple valid TypeScript configurations and no base or default configuration; using "${selectedCandidate.path}" from target "${selectedTarget.target.name}"${configuration}.`
        : null
  };
}

function collectStyleOptions(
  targets: MigrationTargetOptions[]
): Pick<MigrationProjectConfig, 'globalStylePaths' | 'sassIncludePaths'> {
  const globalStylePaths = new Set<string>();
  const sassIncludePaths = new Set<string>();

  for (const target of targets) {
    for (const { value: targetOptions } of target.options) {
      const styles = targetOptions['styles'];
      if (Array.isArray(styles)) {
        for (const style of styles) {
          const stylePath = getStylePath(style);
          if (stylePath) {
            globalStylePaths.add(toWorkspacePath(stylePath));
          }
        }
      }

      const stylePreprocessorOptions = targetOptions['stylePreprocessorOptions'];
      const includePaths = isRecord(stylePreprocessorOptions) ? stylePreprocessorOptions['includePaths'] : undefined;
      if (Array.isArray(includePaths)) {
        for (const includePath of includePaths) {
          if (typeof includePath === 'string') {
            sassIncludePaths.add(toWorkspacePath(includePath));
          }
        }
      }
    }
  }

  return {
    globalStylePaths: [...globalStylePaths],
    sassIncludePaths: [...sassIncludePaths]
  };
}

function createProjectConfig(
  tree: Tree,
  name: string,
  sourceRoot: string,
  targets: MigrationTargetOptions[]
): MigrationProjectConfig {
  return {
    name,
    sourceRoot: toWorkspacePath(sourceRoot),
    ...selectSourceTsconfig(tree, name, targets),
    ...collectStyleOptions(targets)
  };
}

async function readAngularCliWorkspace(tree: Tree): Promise<MigrationWorkspaceConfig> {
  const workspace = await getWorkspace(tree, 'angular.json');
  const projects = new Map<string, MigrationProjectConfig>();

  for (const [name, project] of workspace.projects) {
    const targets = [...project.targets].map(([targetName, target]): MigrationTargetOptions => ({
      name: targetName,
      defaultConfiguration: target.defaultConfiguration ?? null,
      options: [...allTargetOptions(target)].map(([configuration, options]) => ({
        configuration: configuration ?? null,
        value: options
      }))
    }));
    projects.set(name, createProjectConfig(tree, name, project.sourceRoot ?? posix.join(project.root, 'src'), targets));
  }

  return { projects };
}

function getNxTargetOptions(name: string, target: unknown): MigrationTargetOptions | null {
  if (!isRecord(target)) {
    return null;
  }

  const options: MigrationTargetOptions['options'] = [];
  if (isRecord(target['options'])) {
    options.push({ configuration: null, value: target['options'] });
  }

  const configurations = target['configurations'];
  if (isRecord(configurations)) {
    for (const [configurationName, configuration] of Object.entries(configurations)) {
      if (isRecord(configuration)) {
        options.push({ configuration: configurationName, value: configuration });
      }
    }
  }

  return {
    name,
    defaultConfiguration: typeof target['defaultConfiguration'] === 'string' ? target['defaultConfiguration'] : null,
    options
  };
}

function getNxProjectPaths(tree: Tree): string[] {
  const files: string[] = [];
  const visitDirectory = (directoryPath: string) => {
    const directory = tree.getDir(directoryPath || '/');
    if (directory.subfiles.some((fileName) => fileName.toString() === 'project.json')) {
      files.push(posix.join(directoryPath, 'project.json'));
    }
    for (const subdirectory of directory.subdirs) {
      if (!NX_DISCOVERY_IGNORED_DIRECTORIES.has(subdirectory)) {
        visitDirectory(posix.join(directoryPath, subdirectory));
      }
    }
  };
  visitDirectory('');

  return files.map(toWorkspacePath).sort();
}

function readJsonRecord(tree: Tree, filePath: string): Record<string, unknown> {
  let definition: unknown;
  try {
    definition = JSON.parse(tree.readText(filePath));
  } catch (error) {
    throw new SchematicsException(
      `Could not parse Nx project configuration "${filePath}": ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
  if (!isRecord(definition)) {
    throw new SchematicsException(`Nx project configuration "${filePath}" must contain a JSON object.`);
  }
  return definition;
}

function readExplicitNxProjects(tree: Tree, projectPaths: string[]): MigrationWorkspaceConfig {
  const projects = new Map<string, MigrationProjectConfig>();

  for (const projectPath of projectPaths) {
    const definition = readJsonRecord(tree, projectPath);
    const configuredName = definition['name'];
    const projectRoot = posix.dirname(projectPath);
    const name = typeof configuredName === 'string' ? configuredName : posix.basename(projectRoot);
    if (!name) {
      continue;
    }

    const targets = isRecord(definition['targets']) ? definition['targets'] : {};
    const projectTargets = Object.entries(targets)
      .map(([targetName, target]) => getNxTargetOptions(targetName, target))
      .filter((target): target is MigrationTargetOptions => target !== null);
    const sourceRoot = definition['sourceRoot'];
    projects.set(
      name,
      createProjectConfig(
        tree,
        name,
        typeof sourceRoot === 'string' ? sourceRoot : posix.join(projectRoot, 'src'),
        projectTargets
      )
    );
  }

  return { projects };
}

export async function getMigrationWorkspace(tree: Tree): Promise<MigrationWorkspaceConfig> {
  if (tree.exists('angular.json')) {
    return readAngularCliWorkspace(tree);
  }

  const nxProjectPaths = getNxProjectPaths(tree);
  if (nxProjectPaths.length > 0) {
    return readExplicitNxProjects(tree, nxProjectPaths);
  }

  throw new SchematicsException('Could not find an Angular CLI workspace or explicit Nx project.json configuration.');
}
