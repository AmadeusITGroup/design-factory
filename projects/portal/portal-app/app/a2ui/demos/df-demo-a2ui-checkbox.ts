import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-checkbox',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-checkbox" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoCheckbox {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-checkbox',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      { version: '1.0', updateDataModel: { surfaceId: 'demo-checkbox', path: '/', value: { agree: false } } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-checkbox',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['agree', 'newsletter', 'locked']
            },
            {
              component: 'CheckBox',
              id: 'agree',
              label: 'I agree to the terms and conditions',
              value: { '@path': '/agree' },
              '@checks': [
                {
                  condition: { '@call': 'required', args: { value: { '@path': '/agree' } } },
                  message: 'You must accept the terms.'
                }
              ]
            },
            {
              component: 'CheckBox',
              id: 'newsletter',
              label: 'Subscribe to newsletter',
              value: true
            },
            {
              component: 'CheckBox',
              id: 'locked',
              label: 'Locked option (disabled)',
              value: true,
              disabled: true
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-checkbox' } }]);
    });
  }
}
