import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService } from '@a2ui/angular';
import { SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-card',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        <div class="mx-auto" style="max-width: 24rem">
          @defer (on immediate) {
            <a2ui-v09-surface surfaceId="demo-card" />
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
export class DfA2uiDemoCard {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-card',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-card',
          components: [
            {
              component: 'Card',
              id: 'root',
              media: 'card_media',
              title: 'Santorini',
              subtitle: 'Cyclades, Greece',
              child: 'card_body',
              caption: 'card_caption',
              actions: 'card_actions'
            },
            {
              component: 'Image',
              id: 'card_media',
              url: 'assets/img/components/card.webp',
              description: 'Whitewashed villages above the Santorini caldera',
              fit: 'cover'
            },
            {
              component: 'Text',
              id: 'card_body',
              text: 'This card is rendered through the A2UI Card override using Design Factory styling. Media, header, body, caption and actions each map to a df-card section.',
              variant: 'body'
            },
            {
              component: 'Text',
              id: 'card_caption',
              text: 'Best visited from April to October.',
              variant: 'caption'
            },
            {
              component: 'Button',
              id: 'card_actions',
              child: 'card_actions_label',
              variant: 'default',
              action: { event: { name: 'book-trip' } }
            },
            {
              component: 'Text',
              id: 'card_actions_label',
              text: 'Book a trip'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-card') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-card' } }]);
    });
  }
}
