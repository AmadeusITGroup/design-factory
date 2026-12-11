// TODO(df-migration modal.config): [human] NgbModalConfig has no one-to-one replacement. Use provideDfModalConfig for global animation/close-label defaults and pass other reactive options to open().
import { NgbModalConfig } from '@ng-bootstrap/ng-bootstrap/modal';

export function configureModals(config: NgbModalConfig): void {
  config.animation = false;
  config.backdrop = 'static';
}
