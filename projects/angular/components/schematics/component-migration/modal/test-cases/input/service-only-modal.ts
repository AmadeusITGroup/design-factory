import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

export class ServiceOnlyModal {
  constructor(private readonly modal: NgbModal) {}

  open(content: unknown): void {
    this.modal.open(content);
  }
}
