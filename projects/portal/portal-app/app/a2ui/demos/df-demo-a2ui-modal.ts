import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-modal',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-modal" />
        }
        @if (lastAction(); as action) {
          <df-alert class="d-block mt-5" type="info" [dismissible]="false" role="status">
            <df-alert-title>Action received by the application</df-alert-title>
            <df-alert-details>
              <pre class="mb-0 small">{{ action }}</pre>
            </df-alert-details>
          </df-alert>
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoModal {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-modal',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-modal',
          components: [
            {
              id: 'modal_trigger_text',
              component: 'Text',
              text: 'Open booking summary'
            },
            {
              id: 'modal_trigger',
              component: 'Button',
              variant: 'primary',
              child: 'modal_trigger_text',
              action: { event: { name: 'openModal' } }
            },
            {
              id: 'modal_details',
              component: 'Text',
              text: 'Review passenger details and fare conditions before continuing.',
              variant: 'body'
            },
            { id: 'modal_cancel_label', component: 'Text', text: 'Cancel' },
            {
              id: 'modal_cancel',
              component: 'Button',
              child: 'modal_cancel_label',
              action: { event: { name: 'cancelBooking' } }
            },
            { id: 'modal_confirm_label', component: 'Text', text: 'Confirm' },
            {
              id: 'modal_confirm',
              component: 'Button',
              variant: 'primary',
              child: 'modal_confirm_label',
              action: { event: { name: 'confirmBooking' } }
            },
            { id: 'modal_actions', component: 'Row', justify: 'end', children: ['modal_cancel', 'modal_confirm'] },
            {
              id: 'root',
              component: 'Modal',
              trigger: 'modal_trigger',
              content: 'modal_details',
              actions: 'modal_actions',
              title: 'Booking summary',
              modalType: 'info',
              width: 'lg'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-modal') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-modal' } }]);
    });
  }
}
