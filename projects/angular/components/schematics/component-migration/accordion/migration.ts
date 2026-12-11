import { ComponentMigrationDefinition } from '../shared/types';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { migrateAccordionSourceFile } from './steps/accordion-imports';
import { migrateAccordionStyle } from './steps/styles';
import { countLegacyAccordionUsages, migrateAccordionTemplate } from './steps/template-migration';

export const accordionMigration: ComponentMigrationDefinition = {
  id: 'accordion',
  countLegacyTemplateUsages: countLegacyAccordionUsages,
  migrateTemplate: migrateAccordionTemplate,
  migrateStyle: migrateAccordionStyle,
  migrateSourceFile: migrateAccordionSourceFile,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbAccordionConfig'])
};
