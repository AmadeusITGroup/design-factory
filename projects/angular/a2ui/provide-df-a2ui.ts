import { type EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import type { ActionPayload as A2uiClientAction } from '@a2ui/web_core';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, provideMarkdownRenderer } from '@a2ui/angular';
import { createDfA2uiCatalog, type DfA2uiCatalog } from './catalog/df-a2ui-catalog';

// Wires the A2UI 1.0 renderer service with the Design Factory catalog. Register once at
// application (or feature) level; components then render through a2ui-v09-surface. Components
// registered in DfA2uiCatalog are picked up automatically.
export function provideDfA2UI(options?: {
  actionHandler?: (action: A2uiClientAction) => void;
  catalog?: DfA2uiCatalog;
}): EnvironmentProviders {
  const catalog = options?.catalog ?? createDfA2uiCatalog();
  return makeEnvironmentProviders([
    A2uiRendererService,
    // Upstream Text/other components inject MarkdownRenderer; provide it so consumers
    // get working Text out of the box without wiring it themselves.
    provideMarkdownRenderer(),
    {
      provide: A2UI_RENDERER_CONFIG,
      useValue: { catalogs: [catalog], actionHandler: options?.actionHandler, useUniversalComponents: true }
    }
  ]);
}
