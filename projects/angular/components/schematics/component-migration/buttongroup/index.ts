import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { createComponentMigrationSchematic } from '../shared/create-component-schematic';
import { ComponentMigrationSchema } from '../shared/types';
import { buttongroupMigration } from './migration';

const migrateButtongroup = createComponentMigrationSchematic(buttongroupMigration);

export default function buttongroup(options: ComponentMigrationSchema): Rule {
  return (tree: Tree, context: SchematicContext) => {
    if (!options.scan) {
      context.logger.warn(
        'Button group migration expects child controls to be migrated first. Run migrate-button and migrate-dropdown before migrate-buttongroup for best results.'
      );
    }

    return migrateButtongroup(options)(tree, context);
  };
}
