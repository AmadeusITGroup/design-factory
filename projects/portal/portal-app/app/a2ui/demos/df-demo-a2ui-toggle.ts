import { Component, DestroyRef, inject, signal } from '@angular/core';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

@Component({
  selector: 'df-demo-a2ui-toggle',
  imports: [SurfaceComponent],
  template: `
    <div class="df-a2ui-theme border rounded-3 p-5">
      <a2ui-v09-surface surfaceId="demo-toggle" />
      @if (lastAction(); as action) {
        <pre class="mt-3 mb-0 p-2 bg-neutral-soft rounded small">{{ action }}</pre>
      }
    </div>
  `
})
export class DfA2uiDemoToggle {
  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    rendererService.processMessages([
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
    ]);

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
