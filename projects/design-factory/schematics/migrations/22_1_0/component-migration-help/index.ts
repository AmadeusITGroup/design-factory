import { Rule, SchematicContext } from '@angular-devkit/schematics';
import { componentMigrationSchematics } from './migrations';

function formatMigrationCommands(): string {
  return componentMigrationSchematics
    .map((schematic) => `  ng generate @design-factory/angular:${schematic}`)
    .join('\n');
}

export function formatComponentMigrationHelp(): string {
  return `
======================================================================
Design Factory v22.1 component migrations
======================================================================
Optional component migration schematics are available in
@design-factory/angular, but they are not run automatically.

Component migration details:
  https://design-factory.amadeus.net/get-started/migrate/angular

1. Scan first:
  ng generate @design-factory/angular:component-migration

2. Run the migrations you need:
${formatMigrationCommands()}

3. Use the generated .df-migration/ prompt and guides for the AI-assisted migration pass.
======================================================================`;
}

export function logComponentMigrationHelp(context: SchematicContext) {
  for (const line of formatComponentMigrationHelp().split('\n')) {
    context.logger.warn(line);
  }
}

export default function componentMigrationHelp(): Rule {
  return (_tree, context: SchematicContext) => {
    logComponentMigrationHelp(context);
  };
}
