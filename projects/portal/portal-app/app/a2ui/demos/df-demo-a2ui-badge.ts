import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-badge',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-badge" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoBadge {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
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
            { id: 'root', component: 'Row', children: ['confirmed', 'pending', 'delayed', 'live'] },
            { id: 'confirmed', component: 'Badge', text: 'Confirmed', type: 'success' },
            { id: 'pending', component: 'Badge', text: 'Pending', type: 'warning' },
            {
              id: 'delayed',
              component: 'Badge',
              text: 'Delayed',
              type: 'danger',
              size: 'lg',
              iconClass: 'fa-light fa-minus-octagon'
            },
            { id: 'live', component: 'Badge', text: { '@path': '/status' }, type: 'success', appearance: 'dot' }
          ]
        }
      },
      { version: '1.0', updateDataModel: { surfaceId: 'demo-badge', path: '/status', value: 'Online' } }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-badge' } }]);
    });
  }
}
