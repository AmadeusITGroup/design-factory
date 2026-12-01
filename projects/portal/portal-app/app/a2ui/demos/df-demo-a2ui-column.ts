import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-column',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-column" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoColumn {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-column',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-column',
          components: [
            {
              id: 'root',
              component: 'Column',
              align: 'start',
              children: ['header', 'content', 'footer']
            },
            {
              id: 'header',
              component: 'Text',
              text: 'Header',
              variant: 'body'
            },
            {
              id: 'content',
              component: 'Text',
              text: 'Content goes here.',
              variant: 'body'
            },
            {
              id: 'footer',
              component: 'Text',
              text: 'Footer',
              variant: 'caption'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-column' } }]);
    });
  }
}
