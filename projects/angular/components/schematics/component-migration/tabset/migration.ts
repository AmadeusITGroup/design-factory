import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { ComponentMigrationDefinition } from '../shared/types';
import { migrateTabsetStyle } from './steps/styles';
import { migrateTabsetSourceFile } from './steps/tabset-imports';
import { countLegacyTabsetUsages, migrateTabsetTemplate } from './steps/template-migration';

export const tabsetMigration: ComponentMigrationDefinition = {
  id: 'tabset',
  countLegacyTemplateUsages: countLegacyTabsetUsages,
  migrateTemplate: migrateTabsetTemplate,
  migrateStyle: migrateTabsetStyle,
  migrateSourceFile: migrateTabsetSourceFile,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbNavConfig'])
};
