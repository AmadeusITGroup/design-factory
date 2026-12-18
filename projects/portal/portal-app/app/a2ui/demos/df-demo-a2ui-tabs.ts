import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-tabs',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-tabs" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoTabs {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-tabs',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-tabs',
          components: [
            {
              component: 'Tabs',
              id: 'root',
              alignment: 'justified',
              appearance: 'card',
              tabs: [
                { title: 'First', child: 'tab1_content' },
                { title: 'Second', child: 'tab2_content' },
                { title: 'Third', child: 'tab3_content' }
              ]
            },
            {
              component: 'Text',
              id: 'tab1_content',
              text: 'Content of the first tab.',
              variant: 'body'
            },
            {
              component: 'Text',
              id: 'tab2_content',
              text: 'Content of the second tab.',
              variant: 'body'
            },
            {
              component: 'Text',
              id: 'tab3_content',
              text: 'Content of the third tab.',
              variant: 'body'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-tabs' } }]);
    });
  }
}
