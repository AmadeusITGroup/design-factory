import { Component, DestroyRef, inject, signal } from '@angular/core';
import { A2uiRendererService } from '@a2ui/angular/v0_9';
import { SurfaceComponent } from '@a2ui/angular/v0_9';

@Component({
  selector: 'df-demo-a2ui-list',
  standalone: true,
  imports: [SurfaceComponent],
  template: `
    <div class="df-a2ui-theme border rounded-3 p-5">
      <a2ui-v09-surface surfaceId="demo-list" />
      @if (lastAction(); as action) {
        <pre class="mt-3 mb-0 p-2 bg-light rounded small">{{ action }}</pre>
      }
    </div>
  `
})
export class DfA2uiDemoList {
  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    rendererService.processMessages([
      {
        version: 'v0.9',
        createSurface: {
          surfaceId: 'demo-list',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/v1/catalog.json'
        }
      },
      {
        version: 'v0.9',
        updateComponents: {
          surfaceId: 'demo-list',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['list1']
            },
            {
              id: 'list1',
              component: 'List',
              direction: 'vertical',
              children: {
                componentId: 'listItem',
                path: '/items'
              }
            },
            {
              id: 'listItem',
              component: 'Text',
              text: { path: 'text' }
            }
          ]
        }
      },
      {
        version: 'v0.9',
        updateDataModel: {
          surfaceId: 'demo-list',
          path: '/items',
          value: [{ text: 'Item 1' }, { text: 'Item 2' }, { text: 'Item 3' }]
        }
      }
    ]);

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-list') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: 'v0.9', deleteSurface: { surfaceId: 'demo-list' } }]);
    });
  }
}
