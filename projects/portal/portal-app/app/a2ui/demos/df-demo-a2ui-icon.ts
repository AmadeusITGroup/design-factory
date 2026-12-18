import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-icon',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-icon" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoIcon {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-icon',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-icon',
          components: [
            {
              component: 'Row',
              id: 'root',
              children: ['search_icon', 'check_icon', 'settings_icon', 'trash_icon'],
              justify: 'start',
              align: 'center'
            },
            {
              component: 'Icon',
              id: 'search_icon',
              name: 'search',
              '@accessibility': { label: 'Search' }
            },
            {
              component: 'Icon',
              id: 'check_icon',
              name: 'check'
            },
            {
              component: 'Icon',
              id: 'settings_icon',
              name: 'settings'
            },
            {
              component: 'Icon',
              id: 'trash_icon',
              name: 'delete'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-icon' } }]);
    });
  }
}
