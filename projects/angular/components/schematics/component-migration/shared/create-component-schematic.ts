import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { resolveProjectNames } from '../utils/project-names';
import { writeAiMigrationHandoff } from './ai-handoff';
import {
  ComponentMigrationResult,
  createComponentMigrationRunContext,
  migrateProjectComponentTemplates
} from './migrate-project';
import { scheduleComponentMigrationNextSteps } from '../next-steps';
import { scanProjectForComponentMigrations } from './scan-project';
import { ComponentMigrationDefinition, ComponentMigrationSchema } from './types';

function emptyMigrationResult(): ComponentMigrationResult {
  return {
    analyzedSourceFiles: 0,
    analyzedComponents: 0,
    analyzedTemplates: 0,
    analyzedStylesheets: 0,
    changedTemplates: 0,
    changedStylesheets: 0,
    changes: 0,
    changedFiles: [],
    hasLegacyUsages: false
  };
}

function mergeMigrationResults(target: ComponentMigrationResult, source: ComponentMigrationResult) {
  target.analyzedSourceFiles += source.analyzedSourceFiles;
  target.analyzedComponents += source.analyzedComponents;
  target.analyzedTemplates += source.analyzedTemplates;
  target.analyzedStylesheets += source.analyzedStylesheets;
  target.changedTemplates += source.changedTemplates;
  target.changedStylesheets += source.changedStylesheets;
  target.changes += source.changes;
  target.changedFiles.push(...source.changedFiles);
  target.hasLegacyUsages ||= source.hasLegacyUsages;
}

export function createComponentMigrationSchematic(
  migration: ComponentMigrationDefinition
): (options: ComponentMigrationSchema) => Rule {
  return (options: ComponentMigrationSchema) => async (tree: Tree, context: SchematicContext) => {
    const projectNames = await resolveProjectNames(tree, options.project, options.all, (message) =>
      context.logger.warn(message)
    );
    const runContext = createComponentMigrationRunContext();

    if (options.scan) {
      const usageCounts = new Map([[migration.id, 0]]);
      for (const projectName of projectNames) {
        const [result] = await scanProjectForComponentMigrations(tree, projectName, [migration], runContext);
        usageCounts.set(migration.id, (usageCounts.get(migration.id) ?? 0) + result.legacyUsages);
      }
      const result = { migration, legacyUsages: usageCounts.get(migration.id) ?? 0 };
      context.logger.info(`${result.migration.id}: ${result.legacyUsages} usages`);
      return;
    }

    const migrationResult = emptyMigrationResult();
    for (const projectName of projectNames) {
      mergeMigrationResults(
        migrationResult,
        await migrateProjectComponentTemplates(tree, projectName, migration, runContext)
      );
    }

    // Count-only migrations such as slider never edit, so legacy usages alone also need the AI handoff.
    const handoffWritten = migrationResult.changes > 0 || migrationResult.hasLegacyUsages;
    if (handoffWritten) {
      writeAiMigrationHandoff(tree, migration.id);
    }
    scheduleComponentMigrationNextSteps(context, {
      handoffWritten,
      componentId: migration.id,
      analyzedSourceFiles: migrationResult.analyzedSourceFiles,
      analyzedComponents: migrationResult.analyzedComponents,
      analyzedTemplates: migrationResult.analyzedTemplates,
      analyzedStylesheets: migrationResult.analyzedStylesheets,
      changedTemplates: migrationResult.changedTemplates,
      changedStylesheets: migrationResult.changedStylesheets,
      changes: migrationResult.changes
    });
  };
}
