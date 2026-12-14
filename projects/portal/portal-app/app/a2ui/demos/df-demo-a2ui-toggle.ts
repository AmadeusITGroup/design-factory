import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-toggle',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-toggle" />
        }
        @if (lastAction(); as action) {
          <pre class="mt-5 mb-0 p-3 bg-neutral-soft rounded small">{{ action }}</pre>
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoToggle {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-toggle',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateDataModel: { surfaceId: 'demo-toggle', path: '/notifications', value: true }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-toggle',
          components: [
            { id: 'root', component: 'Column', children: ['toggle'] },
            {
              id: 'toggle',
              component: 'Toggle',
              value: { '@path': '/notifications' },
              label: 'Email notifications',
              action: { event: { name: 'notificationsToggled' } },
              '@accessibility': { label: 'Toggle email notifications' }
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-toggle') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-toggle' } }]);
    });
  }
}
