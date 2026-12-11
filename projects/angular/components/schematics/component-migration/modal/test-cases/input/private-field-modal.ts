import { inject } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

export class PrivateFieldModal {
  readonly #modal = inject(NgbModal);
  #ref?: NgbModalRef;

  open(content: unknown): void {
    this.#ref = this.#modal.open(content, { animation: false, keyboard: false });
    void this.#ref.result.then(() => this.saved(), () => this.cancelled());
  }

  private saved(): void {}
  private cancelled(): void {}
}
