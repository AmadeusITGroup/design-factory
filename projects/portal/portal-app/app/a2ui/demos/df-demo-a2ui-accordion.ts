import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CompactDemoComponent } from '@design-factory/df-portal-common/components/demo';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';

type Messages = Parameters<A2uiRendererService['processMessages']>[0];

@Component({
  selector: 'df-demo-a2ui-accordion',
  standalone: true,
  imports: [SurfaceComponent, CompactDemoComponent, DfAlert, DfAlertDetails, DfAlertTitle],
  template: `
    <df-portal-common-demo-compact [files]="files">
      <div class="df-a2ui-theme">
        @defer (on immediate) {
          <a2ui-v09-surface surfaceId="demo-accordion" />
        }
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
export class DfA2uiDemoAccordion {
  protected readonly files: { name: string; code: string }[];

  readonly lastAction = signal<string | null>(null);

  constructor() {
    const rendererService = inject(A2uiRendererService);
    const messages: Messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-accordion',
          catalogId: 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json'
        }
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'demo-accordion',
          components: [
            {
              component: 'Column',
              id: 'root',
              children: ['accordion']
            },
            {
              component: 'Accordion',
              id: 'accordion',
              closeOthers: true,
              subtitleType: 'block',
              action: { event: { name: 'accordionItemChanged' } },
              '@accessibility': { label: 'Travel preparation sections' },
              items: [
                {
                  id: 'documents',
                  title: 'Travel documents',
                  subtitle: 'Passport, visa, and boarding pass reminders',
                  child: 'documents_body',
                  expanded: true
                },
                {
                  id: 'baggage',
                  title: 'Baggage allowance',
                  subtitle: 'Checked and cabin baggage information',
                  child: 'baggage_body',
                  headerAction: { label: 'Add baggage', action: { event: { name: 'add-baggage' } } }
                },
                {
                  id: 'boarding',
                  title: 'Boarding timeline',
                  subtitle: 'When to arrive at the gate',
                  child: 'boarding_body'
                }
              ]
            },
            {
              component: 'Text',
              id: 'documents_body',
              text: 'Bring a valid passport and check visa requirements before departure.',
              variant: 'body'
            },
            {
              component: 'Text',
              id: 'baggage_body',
              text: 'Your fare includes one cabin bag. Add checked baggage before arriving at the airport.',
              variant: 'body'
            },
            {
              component: 'Text',
              id: 'boarding_body',
              text: 'Boarding starts 45 minutes before departure and closes 15 minutes before departure.',
              variant: 'body'
            }
          ]
        }
      }
    ];
    rendererService.processMessages(messages);
    this.files = [{ name: 'surface.json', code: JSON.stringify(messages, null, 2) }];

    const actionSub = rendererService.surfaceGroup.onAction.subscribe((action: Record<string, unknown>) => {
      if (action['surfaceId'] === 'demo-accordion') {
        this.lastAction.set(JSON.stringify(action, null, 2));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      actionSub.unsubscribe();
      rendererService.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'demo-accordion' } }]);
    });
  }
}
