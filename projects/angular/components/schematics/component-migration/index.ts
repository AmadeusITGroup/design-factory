import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { componentMigrations } from './registry';
import { createComponentMigrationRunContext } from './shared/migrate-project';
import { scanProjectForComponentMigrations } from './shared/scan-project';
import { ComponentMigrationSchema } from './shared/types';
import { resolveProjectNames } from './utils/project-names';

export default function componentMigration(options: ComponentMigrationSchema): Rule {
  return async (tree: Tree, context: SchematicContext) => {
    const projectNames = await resolveProjectNames(tree, options.project, options.all, (message) =>
      context.logger.warn(message)
    );
    const runContext = createComponentMigrationRunContext();
    const usageCounts = new Map(componentMigrations.map((migration) => [migration.id, 0]));

    for (const projectName of projectNames) {
      const results = await scanProjectForComponentMigrations(tree, projectName, componentMigrations, runContext);
      for (const result of results) {
        usageCounts.set(result.migration.id, (usageCounts.get(result.migration.id) ?? 0) + result.legacyUsages);
      }
    }

    context.logger.info(
      projectNames.length === 1
        ? `Design Factory component migration scan for project "${projectNames[0]}"`
        : `Design Factory component migration scan for ${projectNames.length} projects`
    );
    for (const migration of componentMigrations) {
      context.logger.info(`${migration.id}: ${usageCounts.get(migration.id) ?? 0} usages`);
    }
  };
}
