import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-divider',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-divider" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoDivider {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-divider',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-divider',
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['before', 'divider', 'after']
            },
            {
              id: 'before',
              component: 'Text',
              text: 'Outbound flight',
              variant: 'body'
            },
            {
              id: 'divider',
              component: 'Divider',
              axis: 'horizontal'
            },
            {
              id: 'after',
              component: 'Text',
              text: 'Return flight',
              variant: 'body'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-divider' } }]);
    });
  }
}
