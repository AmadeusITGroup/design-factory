import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Service, PLATFORM_ID } from '@angular/core';
import {
  DfThemeDefaultService,
  DfThemeService,
  DF_THEME_DEFAULT_STORAGE_KEY,
  provideDfThemeService
} from './theme.service';

type MockMatchMedia = ReturnType<typeof createMockMatchMedia>;

function createMockMatchMedia(darkMatches = false) {
  const listeners: Record<string, ((event: any) => void)[]> = {};
  const mock = ((query: string) => ({
    matches: query === '(prefers-color-scheme: dark)' ? darkMatches : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: (_event: string, handler: (event: any) => void) => {
      listeners[query] ??= [];
      listeners[query].push(handler);
    },
    removeEventListener: () => {},
    dispatchEvent: () => false
  })) as unknown as typeof window.matchMedia;
  return Object.assign(mock, {
    simulateChange(query: string, matches: boolean) {
      for (const handler of listeners[query] ?? []) {
        handler({ matches });
      }
    }
  });
}

describe('DfThemeDefaultService', () => {
  let mockMatchMedia: MockMatchMedia;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-df-theme');
    mockMatchMedia = createMockMatchMedia(false);
    window.matchMedia = mockMatchMedia;
  });

  function createService() {
    return TestBed.inject(DfThemeService) as DfThemeDefaultService;
  }

  it('should be created with default values', () => {
    const service = createService();
    expect(service.allOptions).toEqual(['auto', 'light', 'dark']);
    expect(service.storageKey).toBe(DF_THEME_DEFAULT_STORAGE_KEY);
    expect(service.syncLocalStorage).toBe(true);
    expect(service.viewTransitionAnimation).toBeDefined();
  });

  it('should default to auto/light when system prefers light and localStorage is empty', () => {
    const service = createService();
    // localStorage is empty → selected falls back to 'auto', applied resolves to system theme
    expect(service.selected()).toBe('auto');
    expect(service.applied()).toBe('light');
  });

  it('should default to auto/dark when system prefers dark and localStorage is empty', () => {
    mockMatchMedia = createMockMatchMedia(true);
    window.matchMedia = mockMatchMedia;
    const service = createService();
    expect(service.selected()).toBe('auto');
    expect(service.applied()).toBe('dark');
  });

  it('should set data-df-theme attribute on document element', () => {
    createService();
    TestBed.tick();
    expect(document.documentElement.getAttribute('data-df-theme')).toBe('light');
  });

  it('should change theme when setTheme is called', () => {
    const service = createService();
    service.setTheme('dark');
    TestBed.tick();
    expect(service.selected()).toBe('dark');
    expect(service.applied()).toBe('dark');
    expect(document.documentElement.getAttribute('data-df-theme')).toBe('dark');
  });

  it('should clean up and apply the theme when a view transition is skipped', async () => {
    const service = createService();
    TestBed.tick();
    const initialStyleCount = document.head.querySelectorAll('style').length;
    const originalStartViewTransition = document.startViewTransition;

    document.startViewTransition = vi.fn<typeof document.startViewTransition>((callbackOptions) => {
      const updateCallback = typeof callbackOptions === 'function' ? callbackOptions : callbackOptions?.update;
      void updateCallback?.();
      return {
        ready: Promise.reject(new DOMException('Transition was skipped', 'AbortError')),
        finished: Promise.resolve(),
        updateCallbackDone: Promise.resolve(),
        skipTransition: vi.fn()
      } as unknown as ViewTransition;
    });

    try {
      service.setTheme('dark');
      TestBed.tick();
      await vi.waitFor(() => expect(document.head.querySelectorAll('style')).toHaveLength(initialStyleCount));

      expect(document.documentElement.getAttribute('data-df-theme')).toBe('dark');
    } finally {
      document.startViewTransition = originalStartViewTransition;
    }
  });

  it('should switch to auto and follow system preference', () => {
    const service = createService();
    service.setTheme('light');
    TestBed.tick();
    expect(service.selected()).toBe('light');

    service.setTheme('auto');
    TestBed.tick();
    expect(service.selected()).toBe('auto');
    // system is light by default
    expect(service.applied()).toBe('light');
  });

  it('should react to system theme change when in auto mode', () => {
    const service = createService();
    TestBed.tick();
    // Default is auto (localStorage empty)
    expect(service.selected()).toBe('auto');
    expect(service.applied()).toBe('light');

    mockMatchMedia.simulateChange('(prefers-color-scheme: dark)', true);
    TestBed.tick();
    expect(service.applied()).toBe('dark');

    mockMatchMedia.simulateChange('(prefers-color-scheme: dark)', false);
    TestBed.tick();
    expect(service.applied()).toBe('light');
  });

  it('should not react to system theme change when a specific theme is selected', () => {
    const service = createService();
    service.setTheme('dark');
    TestBed.tick();
    expect(service.applied()).toBe('dark');

    mockMatchMedia.simulateChange('(prefers-color-scheme: dark)', false);
    TestBed.tick();
    expect(service.applied()).toBe('dark');
  });

  describe('localStorage', () => {
    it('should persist theme selection to localStorage', () => {
      const service = createService();
      service.setTheme('dark');
      TestBed.tick();
      expect(localStorage.getItem(DF_THEME_DEFAULT_STORAGE_KEY)).toBe('dark');
    });

    it('should read theme from localStorage on init', () => {
      localStorage.setItem(DF_THEME_DEFAULT_STORAGE_KEY, 'dark');
      const service = createService();
      TestBed.tick();
      expect(service.selected()).toBe('dark');
      expect(service.applied()).toBe('dark');
    });

    it('should read auto from localStorage on init', () => {
      localStorage.setItem(DF_THEME_DEFAULT_STORAGE_KEY, 'auto');
      const service = createService();
      TestBed.tick();
      expect(service.selected()).toBe('auto');
      expect(service.applied()).toBe('light');
    });

    it('should fall back to auto when localStorage has an invalid value', () => {
      localStorage.setItem(DF_THEME_DEFAULT_STORAGE_KEY, 'invalid-theme');
      const service = createService();
      TestBed.tick();
      expect(service.selected()).toBe('auto');
    });

    it('should handle storage events for cross-tab sync', () => {
      const service = createService();
      TestBed.tick();

      window.dispatchEvent(new StorageEvent('storage', { key: DF_THEME_DEFAULT_STORAGE_KEY, newValue: 'dark' }));
      TestBed.tick();
      expect(service.selected()).toBe('dark');
      expect(service.applied()).toBe('dark');
    });

    it('should fall back to auto on storage event with null value', () => {
      const service = createService();
      service.setTheme('dark');
      TestBed.tick();

      window.dispatchEvent(new StorageEvent('storage', { key: DF_THEME_DEFAULT_STORAGE_KEY, newValue: null }));
      TestBed.tick();
      expect(service.selected()).toBe('auto');
    });

    it('should ignore storage events for other keys', () => {
      const service = createService();
      service.setTheme('dark');
      TestBed.tick();

      window.dispatchEvent(new StorageEvent('storage', { key: 'other-key', newValue: 'light' }));
      TestBed.tick();
      expect(service.selected()).toBe('dark');
    });
  });
});

describe('provideDfThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-df-theme');
    window.matchMedia = createMockMatchMedia(false);
  });

  it('should provide and initialize the theme service', () => {
    TestBed.configureTestingModule({
      providers: [provideDfThemeService()]
    });
    TestBed.tick();
    const service = TestBed.inject(DfThemeService);
    expect(service).toBeDefined();
    expect(document.documentElement.getAttribute('data-df-theme')).toBe('light');
  });
});

describe('Custom DfThemeService', () => {
  type CustomMode = 'brand-a' | 'brand-b';

  @Service({ autoProvided: false })
  class CustomThemeService extends DfThemeService<CustomMode> {
    override readonly allOptions: CustomMode[] = ['brand-a', 'brand-b'];
    override readonly storageKey = 'custom-theme';
    override readonly syncLocalStorage = false;
    override readonly viewTransitionAnimation = undefined;

    constructor() {
      super('brand-a', 'brand-b');
      this.init();
    }
  }

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-df-theme');
    window.matchMedia = createMockMatchMedia(false);
    TestBed.configureTestingModule({
      providers: [{ provide: DfThemeService, useClass: CustomThemeService }]
    });
  });

  it('should use custom options', () => {
    const service = TestBed.inject(DfThemeService) as CustomThemeService;
    expect(service.allOptions).toEqual(['brand-a', 'brand-b']);
    expect(service.selected()).toBe('brand-a');
    expect(service.applied()).toBe('brand-a');
  });

  it('should switch between custom themes', () => {
    const service = TestBed.inject(DfThemeService) as CustomThemeService;
    service.setTheme('brand-b');
    TestBed.tick();
    expect(service.selected()).toBe('brand-b');
    expect(service.applied()).toBe('brand-b');
    expect(document.documentElement.getAttribute('data-df-theme')).toBe('brand-b');
  });

  it('should fall back to default when an invalid theme is set', () => {
    const service = TestBed.inject(DfThemeService) as CustomThemeService;
    service.setTheme('invalid' as CustomMode);
    TestBed.tick();
    // 'auto' is not in allOptions, so falls back to defaultMode ('brand-a')
    expect(service.selected()).toBe('brand-a');
  });

  it('should not sync to localStorage when syncLocalStorage is false', () => {
    const service = TestBed.inject(DfThemeService) as CustomThemeService;
    service.setTheme('brand-b');
    TestBed.tick();
    expect(localStorage.getItem('custom-theme')).toBeNull();
  });
});

describe('DfThemeService on server', () => {
  beforeEach(() => {
    window.matchMedia = createMockMatchMedia(false);
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        DfThemeDefaultService,
        { provide: DfThemeService, useExisting: DfThemeDefaultService }
      ]
    });
  });

  it('should default to auto theme on server', () => {
    const service = TestBed.inject(DfThemeService) as DfThemeDefaultService;
    // On server, isPlatformBrowser is false, so defaultMode = 'auto'
    expect(service.selected()).toBe('auto');
    expect(service.applied()).toBe('light');
  });
});
