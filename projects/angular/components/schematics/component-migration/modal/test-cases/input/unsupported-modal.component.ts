import { Component } from '@angular/core';
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  imports: [NgbModalModule],
  template: `
    <ng-template #custom>
      <div class="modal-header draggable-header">
        <h2 class="modal-title">Custom header</h2>
        <app-help></app-help>
        <button class="btn-close" type="button" (click)="dismiss()"></button>
      </div>
      <div class="modal-body">Custom content</div>
      <div class="modal-footer"><button (click)="close()">Close</button></div>
    </ng-template>

    <ng-template #headerless let-close="close">
      <div class="modal-body">Headerless content</div>
      <div class="modal-footer"><button (click)="close()">Close</button></div>
    </ng-template>

    <ng-template #dynamic let-dismiss="dismiss">
      <div class="modal-header">
        <h2 class="modal-title">Conditional layout</h2>
        <button class="btn-close" type="button" (click)="dismiss()"></button>
      </div>
      <div [class]="inline ? 'inline-body' : 'modal-body'">Conditional content</div>
      <div class="modal-footer"><button (click)="dismiss('cancel')">Cancel</button></div>
    </ng-template>
  `
})
export class UnsupportedModalComponent {
  protected readonly inline = false;

  constructor(modal: NgbModal) {
    modal.open(CustomContentComponent, {
      backdrop: false,
      keyboard: this.allowKeyboard,
      scrollable: false,
      container: '#modal-host',
      windowClass: 'feature-modal',
      modalDialogClass: 'draggable-modal',
      backdropClass: 'feature-backdrop',
      beforeDismiss: () => this.confirmDismissal(),
      ariaLabelledBy: 'custom-title',
      ariaDescribedBy: 'custom-description',
      fullscreen: true,
      autoFocus: 'dialog',
      restoreFocus: false
    });

    modal.open(CustomContentComponent, {
      centered: true,
      size: 'lg',
      scrollable: true,
      windowClass: 'authorizer-routing-codes-modal'
    });
  }

  protected readonly allowKeyboard = true;
  private confirmDismissal(): Promise<boolean> {
    return Promise.resolve(true);
  }
}

class CustomContentComponent {}
