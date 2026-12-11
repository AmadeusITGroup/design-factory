import { Tree } from '@angular-devkit/schematics';
import { collectProjectResources, getWorkspaceRelativePath } from './project-resources';
import { ComponentMigrationDefinition, ComponentMigrationRunContext, ComponentMigrationScanResult } from './types';

export async function scanProjectForComponentMigrations(
  tree: Tree,
  projectName: string,
  migrations: ComponentMigrationDefinition[],
  runContext?: Pick<ComponentMigrationRunContext, 'processedSourceFiles'>
): Promise<ComponentMigrationScanResult[]> {
  const { sourceResources } = await collectProjectResources(tree, projectName);
  const usageCounts = new Map(migrations.map((migration) => [migration.id, 0]));

  for (const { sourceFile, templates } of sourceResources) {
    const sourceFilePath = getWorkspaceRelativePath(sourceFile.fileName);
    if (runContext?.processedSourceFiles.has(sourceFilePath)) {
      continue;
    }

    runContext?.processedSourceFiles.add(sourceFilePath);

    for (const template of templates) {
      for (const migration of migrations) {
        usageCounts.set(
          migration.id,
          (usageCounts.get(migration.id) ?? 0) + migration.countLegacyTemplateUsages(template.content)
        );
      }
    }
  }

  return migrations.map((migration) => ({
    migration,
    legacyUsages: usageCounts.get(migration.id) ?? 0
  }));
}
