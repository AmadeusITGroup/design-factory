import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-text-field',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-text-field" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoTextField {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-text-field',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateDataModel: { surfaceId: 'demo-text-field', path: '/', value: { name: 'Jane Doe' } }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-text-field',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['name', 'email', 'pwd']
            },
            {
              component: 'TextField',
              id: 'name',
              label: 'Full name',
              value: { '@path': '/name' },
              variant: 'shortText',
              '@checks': [
                {
                  condition: { '@call': 'required', args: { value: { '@path': '/name' } } },
                  message: 'Enter your full name.'
                }
              ]
            },
            {
              component: 'TextField',
              id: 'email',
              label: 'Email address',
              helpText: 'We only use it to send your receipt.',
              value: '',
              variant: 'shortText'
            },
            {
              component: 'TextField',
              id: 'pwd',
              label: 'Password',
              value: '',
              variant: 'obscured'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-text-field' } }]);
    });
  }
}
