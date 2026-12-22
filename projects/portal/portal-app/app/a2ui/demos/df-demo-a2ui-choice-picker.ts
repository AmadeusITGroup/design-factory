import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-choice-picker',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-choice-picker" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoChoicePicker {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-choice-picker',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-choice-picker',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['label', 'pick', 'country']
            },
            {
              component: 'Text',
              id: 'label',
              text: 'Select your preference:',
              variant: 'body'
            },
            {
              component: 'ChoicePicker',
              id: 'pick',
              variant: 'mutuallyExclusive',
              displayStyle: 'checkbox',
              label: 'Options',
              value: ['option-1'],
              options: [
                { label: 'Option A', value: 'option-1' },
                { label: 'Option B', value: 'option-2' },
                { label: 'Option C (unavailable)', value: 'option-3', disabled: true }
              ]
            },
            {
              component: 'ChoicePicker',
              id: 'country',
              variant: 'mutuallyExclusive',
              label: 'Country (more than 7 options render a select)',
              value: ['fr'],
              options: [
                { label: 'France', value: 'fr' },
                { label: 'Germany', value: 'de' },
                { label: 'Italy', value: 'it' },
                { label: 'Spain', value: 'es' },
                { label: 'Portugal', value: 'pt' },
                { label: 'Belgium', value: 'be' },
                { label: 'Netherlands', value: 'nl' },
                { label: 'Switzerland', value: 'ch' }
              ]
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-choice-picker' } }]);
    });
  }
}
