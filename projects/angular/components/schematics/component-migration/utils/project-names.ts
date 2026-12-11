/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.io/license
 */

import { SchematicsException, Tree } from '@angular-devkit/schematics';
import { getMigrationWorkspace, MigrationWorkspaceConfig } from '../shared/migration-workspace';

function formatProjectOptions(projectNames: string[]): string {
  return projectNames.map((name) => `  --project=${name}`).join('\n');
}

function formatAvailableProjectMessage(projectNames: string[]): string {
  return `Run again with the project you want to migrate:\n\n${formatProjectOptions(
    projectNames
  )}\n\nOr run every migratable project with:\n\n  --all`;
}

function getMigratableProjectNamesFromWorkspace(tree: Tree, workspace: MigrationWorkspaceConfig): string[] {
  const projectNames: string[] = [];

  for (const [projectName, project] of workspace.projects) {
    if (project.sourceTsconfigPath && tree.exists(project.sourceTsconfigPath)) {
      projectNames.push(projectName);
    }
  }

  return projectNames;
}

export async function getMigratableProjectNames(tree: Tree): Promise<string[]> {
  return getMigratableProjectNamesFromWorkspace(tree, await getMigrationWorkspace(tree));
}

export async function resolveProjectNames(
  tree: Tree,
  projectName?: string,
  all?: boolean,
  warn?: (message: string) => void
): Promise<string[]> {
  const workspace = await getMigrationWorkspace(tree);
  const projectNames = getMigratableProjectNamesFromWorkspace(tree, workspace);
  let selectedProjectNames: string[];

  if (all) {
    if (projectNames.length === 0) {
      throw new SchematicsException('No projects with a TypeScript configuration were found.');
    }

    selectedProjectNames = projectNames;
  } else if (projectName) {
    if (!projectNames.includes(projectName)) {
      const suffix =
        projectNames.length === 0
          ? 'No projects with a TypeScript configuration were found.'
          : formatAvailableProjectMessage(projectNames);
      throw new SchematicsException(
        `Project "${projectName}" does not exist or does not have a TypeScript configuration. ${suffix}`
      );
    }

    selectedProjectNames = [projectName];
  } else if (projectNames.length === 1) {
    selectedProjectNames = [projectNames[0]];
  } else if (projectNames.length === 0) {
    throw new SchematicsException(
      'The "project" option is required. No projects with a TypeScript configuration were found.'
    );
  } else {
    throw new SchematicsException(
      `The "project" option is required because this workspace has multiple migratable projects. ${formatAvailableProjectMessage(
        projectNames
      )}`
    );
  }

  for (const selectedProjectName of selectedProjectNames) {
    const warning = workspace.projects.get(selectedProjectName)?.tsconfigSelectionWarning;
    if (warning) {
      warn?.(warning);
    }
  }

  return selectedProjectNames;
}
