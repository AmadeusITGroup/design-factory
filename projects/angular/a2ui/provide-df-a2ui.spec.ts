import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, MarkdownRenderer } from '@a2ui/angular';
import { provideDfA2UI } from './provide-df-a2ui';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

describe('provideDfA2UI', () => {
  it('provides an A2uiRendererService configured with the DF catalog', () => {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    const service = TestBed.inject(A2uiRendererService);
    expect(service).toBeInstanceOf(A2uiRendererService);
  });

  it('registers the DF catalog (containing the basic components) in the config', () => {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    const config = TestBed.inject(A2UI_RENDERER_CONFIG);
    expect(config.catalogs).toHaveLength(1);
    // The catalog map key is the component's PascalCase name field ('Button', not 'button').
    expect(config.catalogs[0].components.get('Button')).toBeDefined();
  });

  it('passes through a consumer action handler', () => {
    const handler = vi.fn();
    TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler: handler })] });
    const config = TestBed.inject(A2UI_RENDERER_CONFIG);
    expect(config.actionHandler).toBe(handler);
  });

  it('provides a MarkdownRenderer so the upstream Text component renders out of the box', () => {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    expect(TestBed.inject(MarkdownRenderer)).toBeTruthy();
  });
});
