import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

export const activeModalProvider = {
  provide: NgbActiveModal,
  useValue: { close() {}, dismiss() {} }
};
