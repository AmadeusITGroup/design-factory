import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';
import { DfSelect } from '@design-factory/angular/select';

@Component({
  imports: [DfSelect, DfFormField, DfLabel, DfModal, DfModalBody, DfModalHeader],
  template: `
    <div class="select-overlays">
      <button type="button" (click)="dialog.open()">Open dialog</button>
      <df-modal #dialog>
        <ng-template>
          <df-modal-header>City dialog</df-modal-header>
          <df-modal-body>
            <df-form-field>
              <df-label>Dialog city</df-label>
              <df-select [options]="options" [(value)]="value" container="body" />
            </df-form-field>
            <div><button type="button" (click)="nested.open()">Open nested dialog</button></div>
          </df-modal-body>
        </ng-template>
      </df-modal>
      <df-modal #nested centered>
        <ng-template>
          <df-modal-header>Nested city dialog</df-modal-header>
          <df-modal-body>
            <df-form-field>
              <df-label>Nested city</df-label>
              <df-select [options]="options" [(value)]="value" container="body" />
            </df-form-field>
          </df-modal-body>
        </ng-template>
      </df-modal>
      <div class="select-scroll-container">
        <div class="select-scroll-content">
          <df-form-field>
            <df-label>Clipped city</df-label>
            <df-select [options]="options" [(value)]="value" clearable container="body" />
          </df-form-field>
        </div>
      </div>
      <div class="select-bottom">
        <df-form-field>
          <df-label>Bottom city</df-label>
          <df-select [options]="options" [(value)]="value" />
        </df-form-field>
      </div>
    </div>
  `,
  styles: `
    .select-overlays {
      padding: var(--df-spacing-4);
    }

    df-form-field {
      width: 320px;
      max-width: 100%;
    }

    .select-scroll-container {
      height: 140px;
      overflow: auto;
      margin-block-start: var(--df-spacing-4);
      border: 1px solid var(--df-color-inert-neutral-main-border);
      padding: var(--df-spacing-3);
    }

    .select-scroll-content {
      height: 400px;
    }

    .select-bottom {
      position: fixed;
      bottom: var(--df-spacing-3);
      inset-inline: var(--df-spacing-4);
    }
  `
})
export class SelectOverlay {
  readonly value = signal<string | null>(null);
  readonly options = Array.from({ length: 40 }, (_, index) => ({
    value: `city-${index}`,
    label:
      index === 1
        ? 'A very long city label that should wrap without widening the popup or overflowing the viewport'
        : `City ${index + 1}`,
    disabled: index === 2
  }));
}
