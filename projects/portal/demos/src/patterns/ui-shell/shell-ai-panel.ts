import { Component, model } from '@angular/core';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfDrawer, DfDrawerFooterTemplate, DfDrawerHeaderTemplate } from '@design-factory/angular/drawer';
import { DfTextArea } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-ui-shell-ai-panel',
  imports: [
    DfAlert,
    DfAlertDetails,
    DfAlertTitle,
    DfButton,
    DfIconButton,
    DfDrawer,
    DfDrawerFooterTemplate,
    DfDrawerHeaderTemplate,
    DfTextArea
  ],
  styles: `
    :host {
      display: contents;
    }
  `,
  template: `
    <!-- Inline next to the content on large screens, overlay below to avoid crushing the main content -->
    <df-drawer
      #aiPanel
      [configuration]="isLgUp() ? 'inline' : 'overlay'"
      position="inline-end"
      [size]="293"
      [focusOnInit]="false"
      [(visible)]="visible"
    >
      <ng-template dfDrawerHeader>
        <h2 class="h6 mb-0">AI Assistant</h2>
        <button
          dfIconButton
          appearance="text"
          class="ms-auto fa-xmark"
          aria-label="Close AI Assistant"
          (click)="aiPanel.close()"
        ></button>
      </ng-template>
      <div class="d-flex flex-column gap-4 p-3">
        <df-alert type="danger">
          <df-alert-title>Apples running low</df-alert-title>
          <df-alert-details>
            Apples will likely run out by 10:00 AM at the current sales pace. Order at least 80 kg.
          </df-alert-details>
        </df-alert>
        <button dfButton appearance="outline">Create restock order</button>
      </div>
      <ng-template dfDrawerFooter>
        <div class="position-relative w-100 p-3">
          <textarea dfTextArea rows="5" placeholder="Tell us what you think" aria-label="Message"></textarea>
          <button
            dfIconButton
            class="position-absolute bottom-0 end-0 m-5 fa-paper-plane"
            aria-label="Send message"
          ></button>
        </div>
      </ng-template>
    </df-drawer>
  `
})
export class UiShellAiPanel {
  readonly visible = model(false);
  readonly isLgUp = trackWindow('lg', true);
}
