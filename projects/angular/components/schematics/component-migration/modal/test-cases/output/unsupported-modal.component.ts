import { DfModalService } from '@design-factory/angular/modal';
import { Component } from '@angular/core';
// TODO(df-migration modal.legacy-import): Legacy modal scope remains for an unmigrated template or second-pass cleanup.
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  imports: [NgbModalModule],
  template: `
    <ng-template #custom>
      <!-- TODO(df-migration modal.custom-header): [human] This header has custom structure, actions, classes, or close behavior. Rebuild it with DfModalHeader without relying on custom modal hooks. -->
      <div class="modal-header draggable-header">
        <h2 class="modal-title">Custom header</h2>
        <app-help></app-help>
        <button class="btn-close" type="button" (click)="dismiss()"></button>
      </div>
      <div class="modal-body">Custom content</div>
      <div class="modal-footer"><button (click)="close()">Close</button></div>
    </ng-template>

    <ng-template #headerless let-close="close">
      <!-- TODO(df-migration modal.header-required): [human] The new modal requires DfModalHeader. Add a standard heading and close behavior before migrating this modal structure. -->
      <div class="modal-body">Headerless content</div>
      <div class="modal-footer"><button (click)="close()">Close</button></div>
    </ng-template>

    <ng-template #dynamic let-dismiss="dismiss">
      <div class="modal-header">
        <h2 class="modal-title">Conditional layout</h2>
        <button class="btn-close" type="button" (click)="dismiss()"></button>
      </div>
      <!-- TODO(df-migration modal.dynamic-structure): A legacy modal section is selected through a dynamic class binding. Rebuild the conditional modal and inline composition explicitly before migrating this group. -->
      <div [class]="inline ? 'inline-body' : 'modal-body'">Conditional content</div>
      <div class="modal-footer"><button (click)="dismiss('cancel')">Cancel</button></div>
    </ng-template>
  `
})
export class UnsupportedModalComponent {
  protected readonly inline = false;

  // TODO(df-migration modal.constructor-injection): Replace this modal constructor injection with the appropriate inject function after reviewing how the parameter is used.
  constructor(modal: DfModalService) {
    modal.open(CustomContentComponent, {
      // TODO(df-migration modal.backdrop): [human] The new modal always renders a backdrop. Replace dynamic or backdrop:false behavior with an explicit product flow.
      backdrop: false,
      // TODO(df-migration modal.dismissal-policy): Express dynamic Escape blocking through disableUserDismissal.
      keyboard: this.allowKeyboard,
      // TODO(df-migration modal.scrolling): [human] Modal bodies now scroll by default. Verify the layout that previously disabled body scrolling.
      scrollable: false,
      // TODO(df-migration modal.container): [human] Custom modal containers are not supported. Move required layout behavior to the application shell.
      container: '#modal-host',
      // TODO(df-migration modal.custom-class): [human] Custom modal class hooks are not supported. Replace this styling with supported modal inputs or content layout.
      windowClass: 'feature-modal',
      // TODO(df-migration modal.custom-class): [human] Custom modal class hooks are not supported. Replace this styling with supported modal inputs or content layout.
      modalDialogClass: 'draggable-modal',
      // TODO(df-migration modal.custom-class): [human] Custom modal class hooks are not supported. Replace this styling with supported modal inputs or content layout.
      backdropClass: 'feature-backdrop',
      // TODO(df-migration modal.before-dismiss): [human] beforeDismiss is not supported. Model asynchronous confirmation as explicit modal content and use disableUserDismissal only for synchronous policy.
      beforeDismiss: () => this.confirmDismissal(),
      // TODO(df-migration modal.accessibility): [human] The new modal gets its accessible name from DfModalHeader. Verify the heading and move descriptive relationships into modal content.
      ariaLabelledBy: 'custom-title',
      // TODO(df-migration modal.accessibility): [human] The new modal gets its accessible name from DfModalHeader. Verify the heading and move descriptive relationships into modal content.
      ariaDescribedBy: 'custom-description',
      // TODO(df-migration modal.fullscreen): [human] Fullscreen modals are not supported. Redesign this flow as a page or use a supported modal width.
      fullscreen: true,
      // TODO(df-migration modal.focus): [human] Verify native autofocus and focus restoration with the new modal focus management, then remove this legacy option.
      autoFocus: 'dialog',
      // TODO(df-migration modal.focus): [human] Verify native autofocus and focus restoration with the new modal focus management, then remove this legacy option.
      restoreFocus: false
    });

    // TODO(df-migration modal.custom-class): [human] Custom modal class hooks are not supported. Replace this styling with supported modal inputs or content layout.
    modal.open(CustomContentComponent, {
      centered: true,
      width: 'lg',
      windowClass: 'authorizer-routing-codes-modal'
    });
  }

  protected readonly allowKeyboard = true;
  private confirmDismissal(): Promise<boolean> {
    return Promise.resolve(true);
  }
}

class CustomContentComponent {}
