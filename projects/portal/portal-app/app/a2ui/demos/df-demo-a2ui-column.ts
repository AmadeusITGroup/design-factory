import { Component, DestroyRef, inject, signal } from '@angular/core';
import { A2uiRendererService } from '@a2ui/angular/v0_9';
import { SurfaceComponent } from '@a2ui/angular/v0_9';

@Component({
  selector: 'df-demo-a2ui-column',
  standalone: true,
  imports: [SurfaceComponent],
  template: `
    <div class="df-a2ui-theme border rounded-3 p-5">
      <a2ui-v09-surface surfaceId="demo-column" />
      @if (lastAction(); as action) {
        <pre class="mt-3 mb-0 p-2 bg-light rounded small">{{ action }}</pre>
      }
    </div>
  `
})
export class DfA2uiDemoColumn {
  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    rendererService.processMessages([
      {
        version: 'v0.9',
        createSurface: {
          surfaceId: 'demo-column',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/v1/catalog.json'
        }
      },
      {
        version: 'v0.9',
        updateComponents: {
          surfaceId: 'demo-column',
          components: [
            {
              component: 'Column',
              id: 'root',
              align: 'center',
              children: ['header', 'content', 'footer']
            },
            {
              component: 'Text',
              id: 'header',
              text: 'Header',
              variant: 'h1'
            },
            {
              component: 'Text',
              id: 'content',
              text: 'Content goes here.',
              variant: 'body'
            },
            {
              component: 'Text',
              id: 'footer',
              text: 'Footer',
              variant: 'caption'
            }
          ]
        }
      }
    ]);

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-column') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: 'v0.9', deleteSurface: { surfaceId: 'demo-column' } }]);
    });
  }
}
