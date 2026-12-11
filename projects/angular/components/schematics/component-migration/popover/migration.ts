import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { findTemplateElements } from '../shared/template-edits';
import { ComponentMigrationDefinition } from '../shared/types';
import { isPopoverElement, migratePopoverTemplate } from './steps/template';
import { migratePopoverStyle } from './steps/styles';
import { editPopoverImports } from './steps/popover-imports';

export const popoverMigration: ComponentMigrationDefinition = {
  id: 'popover',
  countLegacyTemplateUsages: (template) => findTemplateElements(template, isPopoverElement).length,
  migrateTemplate: migratePopoverTemplate,
  migrateStyle: migratePopoverStyle,
  migrateSourceFile: editPopoverImports,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbPopoverConfig'])
};
