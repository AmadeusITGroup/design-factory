// TODO(df-migration modal.active-modal): NgbActiveModal still has non-content or non-standard injection usage. Replace content injection with injectDfModalApi() and revise test providers manually.
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

export const activeModalProvider = {
  provide: NgbActiveModal,
  useValue: { close() {}, dismiss() {} }
};
