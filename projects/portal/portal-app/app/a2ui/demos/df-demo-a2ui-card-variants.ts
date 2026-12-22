import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService } from '@a2ui/angular';
import { SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-card-variants',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        <div class="mx-auto" style="max-width: 40rem">
          @defer (on immediate) {
            <a2ui-v09-surface surfaceId="demo-card-variants" />
          }
        </div>
        @if (lastAction(); as action) {
          <df-alert class="d-block mt-5" type="info" [dismissible]="false" role="status">
            <df-alert-title>Action received by the application</df-alert-title>
            <df-alert-details>
              <pre class="mb-0 small">{{ action }}</pre>
            </df-alert-details>
          </df-alert>
        }
      </div>
    </df-portal-common-demo-compact>
  `
})
export class DfA2uiDemoCardVariants {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-card-variants',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateDataModel: { surfaceId: 'demo-card-variants', path: '/', value: { lounge: false, fare: 'basic' } }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-card-variants',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['button_card', 'lounge_card', 'fare_row']
            },
            {
              component: 'Card',
              id: 'button_card',
              variant: 'button',
              title: 'View my booking',
              subtitle: 'Paris to Athens, 12 May',
              child: 'button_body',
              action: { event: { name: 'open-booking' } }
            },
            { component: 'Text', id: 'button_body', text: 'The whole card is the button.' },
            {
              component: 'Card',
              id: 'lounge_card',
              variant: 'checkbox',
              title: 'Lounge access',
              child: 'lounge_body',
              checked: { '@path': 'lounge' }
            },
            { component: 'Text', id: 'lounge_body', text: 'Add lounge access to your trip.' },
            { component: 'Row', id: 'fare_row', children: ['basic_card', 'flex_card'] },
            {
              component: 'Card',
              id: 'basic_card',
              variant: 'radio',
              title: 'Basic',
              child: 'basic_body',
              value: 'basic',
              selectedValue: { '@path': 'fare' },
              weight: 1
            },
            { component: 'Text', id: 'basic_body', text: 'Cabin bag only.' },
            {
              component: 'Card',
              id: 'flex_card',
              variant: 'radio',
              title: 'Flex',
              child: 'flex_body',
              value: 'flex',
              selectedValue: { '@path': 'fare' },
              weight: 1
            },
            { component: 'Text', id: 'flex_body', text: 'Checked bag and free changes.' }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-card-variants') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-card-variants' } }]);
    });
  }
}
