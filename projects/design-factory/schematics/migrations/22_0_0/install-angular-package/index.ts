import { type Rule, type SchematicContext, type TaskId, type Tree } from '@angular-devkit/schematics';
import { NodePackageInstallTask, RunSchematicTask } from '@angular-devkit/schematics/tasks';
import { addPackageJsonDependency, NodeDependencyType } from '@schematics/angular/utility/dependencies';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const ANGULAR_PACKAGE = '@design-factory/angular';

function readDesignFactoryVersion(): string {
  return JSON.parse(readFileSync(resolve(__dirname, '..', '..', '..', '..', 'package.json'), 'utf-8')).version;
}

function scheduleAiRules(context: SchematicContext, dependencies: TaskId[] = []): void {
  context.addTask(new RunSchematicTask(ANGULAR_PACKAGE, 'ai-rules'), dependencies);
}

export default function installAngularPackage(): Rule {
  return (tree: Tree, context: SchematicContext) => {
    const packageJson = JSON.parse(tree.readText('package.json'));
    if (packageJson.dependencies?.[ANGULAR_PACKAGE] || packageJson.devDependencies?.[ANGULAR_PACKAGE]) {
      context.logger.info(`${ANGULAR_PACKAGE} is already installed.`);
      scheduleAiRules(context);
      return;
    }

    addPackageJsonDependency(tree, {
      type: NodeDependencyType.Default,
      name: ANGULAR_PACKAGE,
      version: readDesignFactoryVersion(),
      overwrite: false
    });

    const installTask = context.addTask(new NodePackageInstallTask());
    scheduleAiRules(context, [installTask]);
    context.logger.info(`Added ${ANGULAR_PACKAGE} to package.json.`);
  };
}
