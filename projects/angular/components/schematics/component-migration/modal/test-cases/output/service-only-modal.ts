import { DfModalService } from '@design-factory/angular/modal';
import { inject } from '@angular/core';


export class ServiceOnlyModal {
  private readonly modal = inject(DfModalService);

  open(content: unknown): void {
    this.modal.open(content);
  }
}
