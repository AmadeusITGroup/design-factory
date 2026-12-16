import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-button',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-button" />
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
export class DfA2uiDemoButton {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-button',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-button',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['label', 'btn', 'btn_danger']
            },
            {
              component: 'Text',
              id: 'label',
              text: 'Click the button:',
              variant: 'body'
            },
            {
              component: 'Button',
              id: 'btn',
              child: 'btn_label',
              variant: 'primary',
              action: { event: { name: 'clicked' } }
            },
            {
              component: 'Text',
              id: 'btn_label',
              text: 'Primary Action'
            },
            {
              component: 'Button',
              id: 'btn_danger',
              child: 'btn_danger_label',
              status: 'danger',
              action: { event: { name: 'deleted' } }
            },
            {
              component: 'Text',
              id: 'btn_danger_label',
              text: 'Delete'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-button') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-button' } }]);
    });
  }
}
