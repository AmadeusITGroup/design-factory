import { DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions, DfModalService, injectDfModalApi, type DfModalApi, type DfModalOpenOptions, type DfModalRef } from '@design-factory/angular/modal';
import { Component, inject, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-mechanical-modal',
  imports: [DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions],
  styles: '/* TODO(df-migration modal.style): [human] Legacy modal selector uses .modal-content. Review the style mapping in .df-migration/modal/guide.md. */ .modal-content { min-height: 20rem; }',
  styleUrl: './mechanical-modal.component.scss',
  template: `
    <ng-template #confirm let-c="close" let-d="dismiss">
      <!-- TODO(df-migration modal.review): This modal structure was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration modal.close-label): The legacy close button label was replaced by the standardized modal header button. Move any required custom label to ariaCloseButtonLabel. -->
      <df-modal-header i18n>
        Delete item?
      </df-modal-header>
      <df-modal-body class="content-layout">
        This action cannot be undone.
      </df-modal-body>
      <df-modal-actions>
        <df-modal-secondary-actions><button type="button" dfModalDismiss>Cancel</button></df-modal-secondary-actions>
        <button type="button" autofocus [dfModalClose]="{ deleted: true }">Delete</button>
        <!-- TODO(df-migration modal.action-handler): This click handler combines modal control with other work. Keep the handler and migrate its modal call manually. -->
        <button type="button" (click)="save(); c()">Save and close</button>
        <!-- TODO(df-migration modal.dismiss-reason): This action uses an application-specific dismissal reason. Choose a standardized reason or model it as a successful close result. -->
        <button type="button" (click)="d('permission-denied')">Reject</button>
      </df-modal-actions>
    </ng-template>
  `
})
export class MechanicalModalComponent {
  private readonly modal = inject(DfModalService);

  open(
    content: TemplateRef<unknown>,
    width: string,
    size: DfModalOpenOptions['width'],
    externalOptions: DfModalOpenOptions
  ): void {
    const options: DfModalOpenOptions = {
      animated: false,
      width: 'lg',
      disableUserDismissal: true,
      centered: true
    };
    // TODO(df-migration modal.width): Verify this width resolves to one of the supported sm, md, lg, or xl presets.
    const dynamicOptions: DfModalOpenOptions = { width: width };
    // TODO(df-migration modal.width): Verify this width resolves to one of the supported sm, md, lg, or xl presets.
    const shorthandOptions: DfModalOpenOptions = { width: size };
    const assertedOptions = { disableUserDismissal: (reason) => reason === 'backdrop', width: 'sm' } as DfModalOpenOptions;
    const updateOptions: DfModalOpenOptions = { centered: true, width: 'sm' };
    const ref: DfModalRef<unknown> = this.modal.open(content, options);

    // TODO(df-migration modal.outcome): Replace result's resolve/reject handling with the non-rejecting outcome promise and branch on outcome.status.
    void ref.result.then((value) => this.saved(value), (reason) => this.dismissed(reason));
    void ref.outcome.finally(() => this.finished());
    // TODO(df-migration modal.outcome): Replace this closed/dismissed stream with the single outcome promise and branch on outcome.status.
    ref.closed.subscribe((value) => this.saved(value));
    // TODO(df-migration modal.outcome): Replace this closed/dismissed stream with the single outcome promise and branch on outcome.status.
    ref.dismissed.subscribe((reason) => this.dismissed(reason));
    // TODO(df-migration modal.lifecycle): This modal-reference lifecycle stream has no direct service API replacement. Move UI lifecycle work into modal content.
    ref.shown.subscribe(() => this.shown());
    // TODO(df-migration modal.lifecycle): Use the modal reference hidden promise for visual completion. Review subscriptions and operators manually.
    ref.hidden.subscribe(() => this.finished());
    // TODO(df-migration modal.component-instance): DfModalRef does not expose componentInstance. Use inputBinding/outputBinding in open({ bindings }); redesign method calls and nested mutation as explicit inputs or outputs.
    ref.componentInstance.item = this.item;
    // TODO(df-migration modal.component-instance): DfModalRef does not expose componentInstance. Use inputBinding/outputBinding in open({ bindings }); redesign method calls and nested mutation as explicit inputs or outputs.
    ref.componentInstance.saved.subscribe(() => this.saved(true));
    // TODO(df-migration modal.update): DfModalRef has no update method. Pass signal-backed reactive options to open() instead.
    ref.update({ size: 'sm' });
    // TODO(df-migration modal.update): DfModalRef has no update method. Pass signal-backed reactive options to open() instead.
    ref.update(updateOptions);
    // TODO(df-migration modal.dismiss-reason): Choose a standardized dismissal reason or return application data through close(result).
    ref.dismiss('permission-denied');
    // TODO(df-migration modal.dismiss-reason): dismissAll() now uses the standardized programmatic reason and does not accept a custom value.
    this.modal.dismissAll();
    // TODO(df-migration modal.active-instances): Active modal instances are not exposed. Use hasOpenModals() or keep application-owned references only where necessary.
    void this.modal.activeInstances;
    void this.modal.open(content, dynamicOptions);
    void this.modal.open(content, shorthandOptions);
    void this.modal.open(content, assertedOptions);
    // TODO(df-migration modal.options): Review this indirect options value against DfModalOpenOptions; unsupported legacy properties cannot be migrated locally.
    void this.modal.open(content, externalOptions);
  }

  describeDismissal(reason: unknown): string {
    if (reason === 'escape') {
      return 'escape';
    }
    if (reason === 'backdrop') {
      return 'backdrop';
    }
    return 'other';
  }

  protected readonly item = { id: 1 };
  private saved(_value: unknown): void {}
  private dismissed(_reason: unknown): void {}
  private finished(): void {}
  private shown(): void {}
}

@Component({ template: '' })
export class MechanicalModalContentComponent {
  public readonly activeModal = injectDfModalApi();

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }
}

@Component({ template: '' })
export class InjectedModalContentComponent {
  private readonly activeModal: DfModalApi = injectDfModalApi();

  close(): void {
    this.activeModal.close();
  }
}
