import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-tag',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-tag" />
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
export class DfA2uiDemoTag {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-tag',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-tag',
          components: [
            {
              id: 'root',
              component: 'Row',
              children: ['business', 'window', 'extra_legroom', 'removable', 'filter', 'long_label']
            },
            { id: 'business', component: 'Tag', text: 'Business', type: 'info' },
            { id: 'window', component: 'Tag', text: 'Window seat', type: 'neutral', appearance: 'outline' },
            { id: 'extra_legroom', component: 'Tag', text: 'Extra legroom', type: 'success', size: 'lg' },
            {
              id: 'removable',
              component: 'Tag',
              text: 'Removable',
              type: 'tip',
              action: { event: { name: 'tagClosed' } }
            },
            {
              id: 'filter',
              component: 'Tag',
              text: 'Direct flights',
              type: 'neutral',
              mode: 'actionable',
              action: { event: { name: 'tagSelected' } }
            },
            {
              id: 'long_label',
              component: 'Tag',
              text: 'A tag label that is longer than thirty characters',
              type: 'neutral',
              appearance: 'outline',
              action: { event: { name: 'tagClosed' } }
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-tag') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-tag' } }]);
    });
  }
}
