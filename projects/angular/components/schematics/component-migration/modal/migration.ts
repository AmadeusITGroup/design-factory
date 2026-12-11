import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { ComponentMigrationDefinition } from '../shared/types';
import { migrateModalStyle } from './steps/styles';
import { editModalSource } from './steps/source';
import { countLegacyModalUsages, migrateModalTemplate } from './steps/template';

export const modalMigration: ComponentMigrationDefinition = {
  id: 'modal',
  countLegacyTemplateUsages: countLegacyModalUsages,
  migrateTemplate: migrateModalTemplate,
  migrateStyle: migrateModalStyle,
  migrateProjectSourceFile: (context) => [
    ...editModalSource(context),
    ...editLegacyConfigTodos(context, ['NgbModalConfig'])
  ]
};
