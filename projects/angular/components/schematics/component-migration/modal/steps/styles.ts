import { migrateLegacyStyleSelectors } from '../../shared/style-todos';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from '../../shared/types';

const LEGACY_MODAL_CLASSES = new Set([
  'modal',
  'modal-backdrop',
  'modal-body',
  'modal-content',
  'modal-dialog',
  'modal-dialog-centered',
  'modal-dialog-scrollable',
  'modal-footer',
  'modal-fullscreen',
  'modal-fullscreen-lg-down',
  'modal-fullscreen-md-down',
  'modal-fullscreen-sm-down',
  'modal-fullscreen-xl-down',
  'modal-fullscreen-xxl-down',
  'modal-header',
  'modal-lg',
  'modal-open',
  'modal-sm',
  'modal-static',
  'modal-title',
  'modal-xl'
]);

const LEGACY_MODAL_ATTRIBUTES = new Set(['ngbAutofocus']);

export function migrateModalStyle(context: ComponentMigrationStyleContext): ComponentMigrationStyleResult {
  return migrateLegacyStyleSelectors(context, {
    componentId: 'modal',
    classes: LEGACY_MODAL_CLASSES,
    attributes: LEGACY_MODAL_ATTRIBUTES
  });
}
