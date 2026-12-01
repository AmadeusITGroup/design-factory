import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-tag',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-tag" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoTag {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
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
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-tag' } }]);
    });
  }
}
