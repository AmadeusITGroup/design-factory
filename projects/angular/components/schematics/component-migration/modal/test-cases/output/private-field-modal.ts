import { DfModalService, type DfModalRef } from '@design-factory/angular/modal';
import { inject } from '@angular/core';

export class PrivateFieldModal {
  readonly #modal = inject(DfModalService);
  #ref?: DfModalRef<unknown>;

  open(content: unknown): void {
    this.#ref = this.#modal.open(content, { animated: false, disableUserDismissal: (reason) => reason === 'escape' });
    // TODO(df-migration modal.outcome): Replace result's resolve/reject handling with the non-rejecting outcome promise and branch on outcome.status.
    void this.#ref.result.then(() => this.saved(), () => this.cancelled());
  }

  private saved(): void {}
  private cancelled(): void {}
}
