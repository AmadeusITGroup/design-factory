import { Component, DestroyRef, inject } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-date-time-input',
  imports: [SurfaceComponent, CompactDemoComponent],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-date-time-input" />
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoDateTimeInput {
  protected readonly files: { name: string; code: string }[];

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-date-time-input',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-date-time-input',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['title', 'date_time', 'date_only', 'time_only']
            },
            {
              component: 'Text',
              id: 'title',
              text: 'Native date and time inputs with Design Factory tokens',
              variant: 'body'
            },
            {
              component: 'DateTimeInput',
              id: 'date_time',
              label: 'Departure date and time',
              value: '2026-07-23T14:30:00',
              enableDate: true,
              enableTime: true
            },
            {
              component: 'DateTimeInput',
              id: 'date_only',
              label: 'Departure date',
              value: '2026-07-23',
              enableDate: true,
              enableTime: false
            },
            {
              component: 'DateTimeInput',
              id: 'time_only',
              label: 'Departure time',
              value: '2026-07-23T14:30:00',
              enableDate: false,
              enableTime: true
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    inject(DestroyRef).onDestroy(() => {
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-date-time-input' } }]);
    });
  }
}
