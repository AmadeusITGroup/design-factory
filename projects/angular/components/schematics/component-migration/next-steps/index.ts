import { Rule, SchematicContext } from '@angular-devkit/schematics';
import { RunSchematicTask } from '@angular-devkit/schematics/tasks';

export interface NextStepsSchema {
  componentId: string;
  handoffWritten: boolean;
  analyzedSourceFiles: number;
  analyzedComponents: number;
  analyzedTemplates: number;
  analyzedStylesheets: number;
  changedTemplates: number;
  changedStylesheets: number;
  changes: number;
}

export function formatComponentMigrationNextSteps(options: NextStepsSchema): string {
  return `
======================================================================
Design Factory migration next steps
======================================================================
Latest deterministic run (${options.componentId}): ${options.changedTemplates} templates and ${options.changedStylesheets} stylesheets changed, ${options.changes} edits.
Analyzed ${options.analyzedSourceFiles} source files, ${options.analyzedComponents} components, ${options.analyzedTemplates} templates, and ${options.analyzedStylesheets} stylesheets.
AI handoff updated in .df-migration/. It includes every generated component guide.
Migration guide: https://design-factory.amadeus.net/get-started/migrate

1. Run more component migration schematics if you want to hand off several components to AI at once.
2. Review the deterministic schematic changes. Stage them with .df-migration/ if you want to keep the deterministic and AI-assisted phases separately reviewable.
3. Start the AI-assisted migration phase by asking your AI tool to execute .df-migration/prompt.md. For example:
  copilot --autopilot -i 'Please execute the instructions in .df-migration/prompt.md.'
  See the migration guide for model and permission recommendations.
======================================================================`;
}

export function logComponentMigrationNextSteps(context: SchematicContext, options: NextStepsSchema) {
  if (!options.handoffWritten) {
    context.logger.info(
      `${options.componentId}: no legacy usages found in ${options.analyzedSourceFiles} source files. AI handoff not written.`
    );
    return;
  }
  for (const line of formatComponentMigrationNextSteps(options).split('\n')) {
    context.logger.warn(line);
  }
}

export function scheduleComponentMigrationNextSteps(context: SchematicContext, options: NextStepsSchema) {
  context.addTask(new RunSchematicTask('component-migration-next-steps', options));
}

export default function nextSteps(options: NextStepsSchema): Rule {
  return (_tree, context: SchematicContext) => {
    logComponentMigrationNextSteps(context, options);
  };
}
