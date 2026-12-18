import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-alert',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-alert" />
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
export class DfA2uiDemoAlert {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-alert',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-alert',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['alert', 'dismissible_alert']
            },
            {
              component: 'Alert',
              id: 'alert',
              title: 'Flight status changed',
              details: 'Gate A12 is now boarding. Please proceed to the gate.',
              type: 'info',
              appearance: 'default',
              size: 'md',
              '@accessibility': { label: 'Flight status changed alert' }
            },
            {
              component: 'Alert',
              id: 'dismissible_alert',
              title: 'Your seat selection was saved',
              type: 'success',
              dismissible: true,
              action: { event: { name: 'seat-alert-dismissed' } }
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-alert') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-alert' } }]);
    });
  }
}
