import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { NodePackageInstallTask } from '@angular-devkit/schematics/tasks';
import { addPackageJsonDependency, NodeDependencyType } from '@schematics/angular/utility/dependencies';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const listPeerDependencies = function* (pkgJson: {
  peerDependencies: Record<string, string>;
  peerDependenciesMeta?: Record<string, { optional?: boolean }>;
}): Iterable<{ name: string; version: string; required: boolean }> {
  for (const [name, version] of Object.entries(pkgJson.peerDependencies)) {
    yield { name, version, required: !pkgJson['peerDependenciesMeta']?.[name]?.optional };
  }
};

// Explicitly add the peer dependencies as main dependencies.
export function addDependencies(forcePackages?: Set<string>): Rule {
  return (tree: Tree) => {
    const treePackageJson = JSON.parse(tree.read('package.json')!.toString('utf-8'));
    const dfPackageJson = JSON.parse(
      readFileSync(resolve(__dirname, '..', '..', '..', 'package.json'), { encoding: 'utf-8' })
    );
    const dfStylesPackageJson = JSON.parse(
      readFileSync(resolve(__dirname, '..', '..', '..', '..', 'styles', 'package.json'), { encoding: 'utf-8' })
    );
    for (const { name, version, required } of [
      ...listPeerDependencies(dfStylesPackageJson),
      ...listPeerDependencies(dfPackageJson)
    ]) {
      const foundDependency = treePackageJson.dependencies?.[name]
        ? NodeDependencyType.Default
        : treePackageJson.devDependencies?.[name]
          ? NodeDependencyType.Dev
          : null;
      if (required || foundDependency || forcePackages?.has(name)) {
        addPackageJsonDependency(tree, {
          type: foundDependency ?? NodeDependencyType.Default,
          name,
          version,
          overwrite: !name.startsWith('@angular/')
        });
      }
    }
  };
}

// Schedule a package install, also installing the dependencies set up in the above step.
export function install(): Rule {
  return (tree: Tree, context: SchematicContext) => {
    context.addTask(new NodePackageInstallTask());
    return tree;
  };
}
