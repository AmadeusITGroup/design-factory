import { ComponentMigrationDefinition } from '../shared/types';
import { migrateToggleStyle } from './steps/styles';
import { migrateToggleSourceFile } from './steps/toggle-imports';
import { countLegacyToggleUsages, migrateToggleTemplate } from './steps/template-migration';

export const toggleMigration: ComponentMigrationDefinition = {
  id: 'toggle',
  countLegacyTemplateUsages: countLegacyToggleUsages,
  migrateTemplate: migrateToggleTemplate,
  migrateStyle: migrateToggleStyle,
  migrateSourceFile: migrateToggleSourceFile
};
