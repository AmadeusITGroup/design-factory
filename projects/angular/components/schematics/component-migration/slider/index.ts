import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { createComponentMigrationSchematic } from '../shared/create-component-schematic';
import { createComponentMigrationRunContext } from '../shared/migrate-project';
import { scanProjectForComponentMigrations } from '../shared/scan-project';
import { ComponentMigrationSchema } from '../shared/types';
import { resolveProjectNames } from '../utils/project-names';
import { agnosSliderUsages, ngxSliderUsages, sliderMigration } from './migration';

const runSliderMigration = createComponentMigrationSchematic(sliderMigration);

// The shared scan only prints the combined total, so the slider scan reports each legacy library.
function scanSliderUsages(options: ComponentMigrationSchema): Rule {
  return async (tree: Tree, context: SchematicContext) => {
    const projectNames = await resolveProjectNames(tree, options.project, options.all, (message) =>
      context.logger.warn(message)
    );
    const runContext = createComponentMigrationRunContext();
    let ngxSliders = 0;
    let agnosSliders = 0;

    for (const projectName of projectNames) {
      const [ngx, agnos] = await scanProjectForComponentMigrations(
        tree,
        projectName,
        [ngxSliderUsages, agnosSliderUsages],
        runContext
      );
      ngxSliders += ngx.legacyUsages;
      agnosSliders += agnos.legacyUsages;
    }

    context.logger.info(`${sliderMigration.id}: ${ngxSliders} ngx-slider and ${agnosSliders} AgnosUI slider usages`);
  };
}

export default function migrateSlider(options: ComponentMigrationSchema): Rule {
  return options.scan ? scanSliderUsages(options) : runSliderMigration(options);
}
