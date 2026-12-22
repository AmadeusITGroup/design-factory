import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-image',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-image" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoImage {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-image',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-image',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['header_image', 'avatar_row']
            },
            {
              component: 'Image',
              id: 'header_image',
              url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=80',
              description: 'A green landscape with a lake and hills',
              fit: 'cover',
              variant: 'header'
            },
            {
              component: 'Row',
              id: 'avatar_row',
              children: ['avatar_image', 'image_caption'],
              align: 'center'
            },
            {
              component: 'Image',
              id: 'avatar_image',
              url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
              description: 'Profile portrait',
              fit: 'cover',
              variant: 'avatar'
            },
            {
              component: 'Text',
              id: 'image_caption',
              text: 'Image uses the upstream renderer with Design Factory token mapped radius and sizing.',
              variant: 'body'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-image' } }]);
    });
  }
}
