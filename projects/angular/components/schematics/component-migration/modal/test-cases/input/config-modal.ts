import { NgbModalConfig } from '@ng-bootstrap/ng-bootstrap/modal';

export function configureModals(config: NgbModalConfig): void {
  config.animation = false;
  config.backdrop = 'static';
}
