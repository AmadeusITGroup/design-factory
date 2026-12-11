import { beforeEach, describe, expect, test, vi } from 'vitest';
import { lockBodyScroll } from './scrollbars';

describe('scrollbars', () => {
  const style = document.body.style;
  const releases: (() => void)[] = [];

  const lock = () => {
    const release = lockBodyScroll();
    releases.push(release);
    return release;
  };

  beforeEach(() => {
    const initialStyle = style.cssText;
    style.overflow = 'scroll';
    return () => {
      releases.splice(0).forEach((release) => release());
      style.cssText = initialStyle;
      vi.restoreAllMocks();
    };
  });

  test('basic feature, restore body overflow to scroll', () => {
    const release = lock();
    expect(document.body.style.overflow).toBe('hidden');
    release();
    expect(document.body.style.overflow).toBe('scroll');
  });

  test('basic feature, restore body overflow to auto', () => {
    document.body.style.overflow = 'auto';
    const release = lock();
    expect(document.body.style.overflow).toBe('hidden');
    release();
    expect(document.body.style.overflow).toBe('auto');
  });

  test('double release does not unlock another owner', () => {
    const releaseFirst = lock();
    const releaseSecond = lock();
    expect(document.body.style.overflow).toBe('hidden');
    releaseFirst();
    releaseFirst();
    expect(document.body.style.overflow).toBe('hidden');
    releaseSecond();
    expect(document.body.style.overflow).toBe('scroll');
    const releaseThird = lock();
    releaseSecond();
    expect(document.body.style.overflow).toBe('hidden');
    releaseThird();
    expect(document.body.style.overflow).toBe('scroll');
  });

  test('check paddingRight', () => {
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(window.innerWidth - 15);
    document.body.style.paddingRight = '10px';
    expect(document.body.style.paddingRight).toBe('10px');
    const releaseFirst = lock();
    const releaseSecond = lock();
    expect(document.body.style.paddingRight).toBe('25px');
    expect(document.body.style.overflow).toBe('hidden');
    releaseSecond();
    expect(document.body.style.paddingRight).toBe('25px');
    releaseFirst();
    expect(document.body.style.overflow).toBe('scroll');
    expect(document.body.style.paddingRight).toBe('10px');
  });

  test('restores independent inline overflow values and priorities', () => {
    style.setProperty('overflow-x', 'auto', 'important');
    style.setProperty('overflow-y', 'scroll');
    const release = lock();
    expect(style.overflow).toBe('hidden');
    release();
    expect(style.overflowX).toBe('auto');
    expect(style.getPropertyPriority('overflow-x')).toBe('important');
    expect(style.overflowY).toBe('scroll');
  });
});
