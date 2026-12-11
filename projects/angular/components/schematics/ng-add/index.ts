import { chain, Rule, SchematicContext, Tree, SchematicsException } from '@angular-devkit/schematics';
import { NodePackageInstallTask, RunSchematicTask } from '@angular-devkit/schematics/tasks';
import { addPackageJsonDependency, NodeDependencyType } from '@schematics/angular/utility/dependencies';
import { getWorkspace } from '@schematics/angular/utility/workspace';
import { resolve } from 'path';
import { readFileSync } from 'fs';
import { Schema } from './schema';

// Explicitly add the peer dependencies as main dependencies.
function addDependencies(): Rule {
  return (tree: Tree) => {
    const dfDependencies = JSON.parse(
      readFileSync(resolve(__dirname, '..', '..', 'package.json'), { encoding: 'utf-8' })
    ).peerDependencies as Record<string, string>;
    for (const dependency in dfDependencies) {
      if (Object.prototype.hasOwnProperty.call(dfDependencies, dependency)) {
        addPackageJsonDependency(tree, {
          type: NodeDependencyType.Default,
          name: dependency,
          version: dfDependencies[dependency]
        });
      }
    }
  };
}

// Schedule a package install, also installing the dependencies set up in the above step.
function install(): Rule {
  return (tree: Tree, context: SchematicContext) => {
    context.addTask(new NodePackageInstallTask());
    return tree;
  };
}

// Add DF styles to the main styles file. If no styles.scss found, add DF styles to the workspace.
function addDFStyles(options: Schema): Rule {
  return async (tree: Tree, context: SchematicContext) => {
    const workspace = await getWorkspace(tree);
    const project = workspace.projects.get(options.project!);
    if (!project) {
      throw new SchematicsException(`Project "${options.project}" does not exist.`);
    }
    if (project.extensions['projectType'] !== 'application') {
      throw new SchematicsException(`Requires a project type of "application".`);
    }
    const scssStylePath = `${project.sourceRoot ?? ''}/styles.scss`;
    const cssStylePath = `${project.sourceRoot ?? ''}/styles.css`;
    const foundScss = tree.exists(scssStylePath);
    const foundCss = !foundScss && tree.exists(cssStylePath);
    // if the main `styles.scss` is found, append the df styles imports at the end
    if (foundScss || foundCss) {
      const recorder = tree.beginUpdate(foundScss ? scssStylePath : cssStylePath);
      recorder.insertRight(
        tree.readText(foundScss ? scssStylePath : cssStylePath).length,
        `
${foundCss ? '@import' : '@use'} '@design-factory/styles/bundle';
`
      );
      tree.commitUpdate(recorder);
    } else {
      context.logger.warn(
        `Could not find styles.scss or styles.css in the project source root. Please make sure to import Design Factory styles manually.`
      );
    }
  };
}

export default function ngAdd(options: Schema): Rule {
  return (_tree: Tree, context: SchematicContext) => {
    context.addTask(
      new RunSchematicTask('@angular/localize', 'ng-add', options.project ? { project: options.project } : {})
    );
    return chain([addDependencies(), install(), addDFStyles(options)]);
  };
}
