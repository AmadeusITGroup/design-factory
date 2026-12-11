import { computed, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { trackWindow } from './breakpoints';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('trackWindow', () => {
  it.each([undefined, false, true])('uses server fallback %s without calling matchMedia', (serverValue) => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }]
    });
    const matchMedia = vi.spyOn(window, 'matchMedia');

    for (const breakpoint of ['sm', 'md', 'lg', 'xl', 'xxl'] as const) {
      expect(TestBed.runInInjectionContext(() => trackWindow(breakpoint, serverValue))()).toBe(serverValue ?? false);
    }
    expect(matchMedia).not.toHaveBeenCalled();
  });

  it('fails before subscribing outside an injection context', () => {
    const matchMedia = vi.spyOn(window, 'matchMedia');

    expect(() => trackWindow('lg')).toThrow(/NG0203: trackWindow\(\) can only be used within an injection context/);
    expect(matchMedia).not.toHaveBeenCalled();
  });

  it('fails before subscribing within a reactive context', () => {
    const matchMedia = vi.spyOn(window, 'matchMedia');
    const breakpoint = computed(() => trackWindow('lg'));

    expect(() => breakpoint()).toThrow(/NG0602: trackWindow\(\) cannot be called from within a reactive context/);
    expect(matchMedia).not.toHaveBeenCalled();
  });

  it.each([
    { matches: false, serverValue: undefined },
    { matches: true, serverValue: undefined },
    { matches: false, serverValue: true },
    { matches: true, serverValue: false }
  ])('tracks browser match $matches regardless of server fallback $serverValue', ({ matches, serverValue }) => {
    const removeEventListener = vi.fn();
    const matchMedia = vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches,
      addEventListener: vi.fn(),
      removeEventListener
    } as unknown as MediaQueryList);

    const breakpoint = TestBed.runInInjectionContext(() => trackWindow('lg', serverValue));

    expect(breakpoint()).toBe(matches);
    expect(matchMedia).toHaveBeenCalledWith('(width >= 992px)');

    TestBed.resetTestingModule();
    expect(removeEventListener).toHaveBeenCalledOnce();
  });
});
