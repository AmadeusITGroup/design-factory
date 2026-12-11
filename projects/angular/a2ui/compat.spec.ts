import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import {
  A2uiRendererService,
  A2UI_RENDERER_CONFIG,
  BasicCatalog,
  SurfaceComponent,
  ComponentHostComponent
} from '@a2ui/angular';

// When run via the @angular/build:unit-test builder the TestBed environment is
// already initialised. When run directly with vitest (e.g. for isolated compat
// verification) we initialise it ourselves; the guard prevents double-init.
const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

describe('@a2ui/angular compatibility under Angular 22', () => {
  it('exposes the 1.0 renderer service, config token and host components', () => {
    expect(typeof A2uiRendererService).toBe('function');
    expect(A2UI_RENDERER_CONFIG).toBeDefined();
    expect(typeof BasicCatalog).toBe('function');
    expect(typeof SurfaceComponent).toBe('function');
    expect(typeof ComponentHostComponent).toBe('function');
  });

  it('constructs A2uiRendererService from an empty catalog config through DI', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const service = TestBed.inject(A2uiRendererService);
    expect(service).toBeInstanceOf(A2uiRendererService);
    expect(service.surfaceGroup).toBeDefined();
  });
});
