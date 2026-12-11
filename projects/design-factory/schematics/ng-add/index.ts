import { chain, Rule, SchematicContext, SchematicsException, Tree } from '@angular-devkit/schematics';
import { RunSchematicTask } from '@angular-devkit/schematics/tasks';
import { getWorkspace } from '@schematics/angular/utility/workspace';
import { addDependencies, install } from '../migrations/utils/add-dependencies';
import { Schema } from './schema';

// Add DF styles to the main styles file. If no styles.scss found, add DF styles to the workspace.
function addDFStyles(options: Schema): Rule {
  return async (tree: Tree, context: SchematicContext) => {
    const workspace = await getWorkspace(tree);
    const project = workspace.projects.get(options.project!);
    if (!project) {
      throw new SchematicsException(`Project name architect doesn't not exist.`);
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
    context.addTask(new RunSchematicTask('ai-rules', { project: options.project }));
    return chain([addDependencies(), install(), addDFStyles(options)]);
  };
}
