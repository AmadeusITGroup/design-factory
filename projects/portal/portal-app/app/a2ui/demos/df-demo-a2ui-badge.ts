import { Component, DestroyRef, inject } from '@angular/core';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

@Component({
  selector: 'df-demo-a2ui-badge',
  imports: [SurfaceComponent],
  template: `
    <div class="df-a2ui-theme border rounded-3 p-5">
      <a2ui-v09-surface surfaceId="demo-badge" />
    </div>
  `
})
export class DfA2uiDemoBadge {
  constructor() {
    const rendererService = inject(A2uiRendererService);
    rendererService.processMessages([
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-badge',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-badge',
          components: [
            { id: 'root', component: 'Row', children: ['confirmed', 'pending', 'delayed'] },
            { id: 'confirmed', component: 'Badge', text: 'Confirmed', type: 'success' },
            { id: 'pending', component: 'Badge', text: 'Pending', type: 'warning' },
            { id: 'delayed', component: 'Badge', text: 'Delayed', type: 'danger', size: 'lg' }
          ]
        }
      }
    ]);

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-badge' } }]);
    });
  }
}
