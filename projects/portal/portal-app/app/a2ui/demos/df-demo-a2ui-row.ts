import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-row',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-row" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoRow {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-row',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-row',
          components: [
            {
              id: 'root',
              component: 'Row',
              align: 'stretch',
              children: ['summary', 'details', 'extras']
            },
            {
              id: 'summary',
              component: 'Card',
              title: 'Weight 1',
              child: 'summary_text',
              weight: 1
            },
            {
              id: 'summary_text',
              component: 'Text',
              text: 'Takes one part of the row.',
              variant: 'body'
            },
            {
              id: 'details',
              component: 'Card',
              title: 'Weight 2',
              child: 'details_text',
              weight: 2
            },
            {
              id: 'details_text',
              component: 'Text',
              text: 'Takes twice as much room as its siblings.',
              variant: 'body'
            },
            {
              id: 'extras',
              component: 'Card',
              title: 'Weight 1',
              child: 'extras_text',
              weight: 1
            },
            {
              id: 'extras_text',
              component: 'Text',
              text: 'Also one part of the row.',
              variant: 'body'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-row' } }]);
    });
  }
}
