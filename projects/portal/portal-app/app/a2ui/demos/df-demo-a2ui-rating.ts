import { Component, DestroyRef, inject, signal } from '@angular/core';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

@Component({
  selector: 'df-demo-a2ui-rating',
  imports: [SurfaceComponent],
  template: `
    <div class="df-a2ui-theme border rounded-3 p-5">
      <a2ui-v09-surface surfaceId="demo-rating" />
      @if (lastAction(); as action) {
        <pre class="mt-3 mb-0 p-2 bg-neutral-soft rounded small">{{ action }}</pre>
      }
    </div>
  `
})
export class DfA2uiDemoRating {
  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    rendererService.processMessages([
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-rating',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateDataModel: { surfaceId: 'demo-rating', path: '/score', value: 4 }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-rating',
          components: [
            { id: 'root', component: 'Column', children: ['rating'] },
            {
              id: 'rating',
              component: 'Rating',
              value: { '@path': '/score' },
              max: 5,
              showValue: true,
              action: { event: { name: 'flightRated' } },
              '@accessibility': { label: 'Rate your flight' }
            }
          ]
        }
      }
    ]);

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-rating') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-rating' } }]);
    });
  }
}
