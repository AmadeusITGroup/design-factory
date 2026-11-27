import { Component, DestroyRef, inject } from '@angular/core';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

@Component({
  selector: 'df-demo-a2ui-tag',
  imports: [SurfaceComponent],
  template: `
    <div class="df-a2ui-theme border rounded-3 p-5">
      <a2ui-v09-surface surfaceId="demo-tag" />
    </div>
  `
})
export class DfA2uiDemoTag {
  constructor() {
    const rendererService = inject(A2uiRendererService);
    rendererService.processMessages([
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
            { id: 'root', component: 'Row', children: ['business', 'window', 'extra_legroom'] },
            { id: 'business', component: 'Tag', text: 'Business', type: 'info' },
            { id: 'window', component: 'Tag', text: 'Window seat', type: 'neutral', appearance: 'outline' },
            { id: 'extra_legroom', component: 'Tag', text: 'Extra legroom', type: 'success', size: 'lg' }
          ]
        }
      }
    ]);

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-tag' } }]);
    });
  }
}
