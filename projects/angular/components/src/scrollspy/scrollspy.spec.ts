import { Component, computed, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from './scrollspy';
import { injectDfScrollSpyConfig, provideDfScrollSpyConfig } from './scrollspy.config';

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  readonly observe = vi.fn();
  readonly disconnect = vi.fn();

  constructor(
    readonly callback: IntersectionObserverCallback,
    readonly options?: IntersectionObserverInit
  ) {
    MockIntersectionObserver.instances.push(this);
  }

  trigger(entries: IntersectionObserverEntry[]): void {
    this.callback(entries, this as unknown as IntersectionObserver);
  }
}

@Component({
  template: `
    <div dfScrollSpy #scrollSpy="dfScrollSpy">
      <section dfScrollSpyFragment="one">One fragment</section>
      <section dfScrollSpyFragment="two">Two fragment</section>
    </div>

    <df-scrollspy-menu [scrollSpy]="scrollSpy" aria-label="Contents">
      <df-scrollspy-item fragment="one">One</df-scrollspy-item>
      <df-scrollspy-item fragment="two" nested status="warning" [statusLabel]="statusLabel()">Two</df-scrollspy-item>
    </df-scrollspy-menu>
  `,
  imports: [DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu]
})
class ScrollSpyHost {
  readonly scrollSpy = viewChild.required(DfScrollSpy);
  readonly statusLabel = signal<string | undefined>(undefined);
}

describe('DfScrollSpy directives and components', () => {
  it('should identify injectDfScrollSpyConfig when called outside an injection context', () => {
    expect(() => injectDfScrollSpyConfig()).toThrow(
      /NG0203: injectDfScrollSpyConfig\(\) can only be used within an injection context/
    );
  });

  it('should identify injectDfScrollSpyConfig when called within a reactive context', () => {
    const config = computed(() => injectDfScrollSpyConfig());

    expect(() => config()).toThrow(
      /NG0602: injectDfScrollSpyConfig\(\) cannot be called from within a reactive context/
    );
  });

  beforeEach(() => {
    MockIntersectionObserver.instances = [];
    vi.stubGlobal('CSS', { escape: (value: string) => value });
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1);
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('starts the scrollspy and registers its fragments', async () => {
    const fixture = TestBed.createComponent(ScrollSpyHost);
    await fixture.whenStable();

    const menu = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('df-scrollspy-menu');
    expect(menu?.classList.contains('df-scrollspy-menu')).toBe(true);
    expect(menu?.getAttribute('role')).toBe('navigation');
    expect(menu?.getAttribute('aria-label')).toBe('Contents');

    const observer = MockIntersectionObserver.instances[0];
    expect(observer.options).toMatchObject({ root: fixture.nativeElement.querySelector('[dfScrollSpy]') });
    expect(observer.observe).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.scrollSpy().active()).toBe('');
  });

  it('updates the active item and its accessibility state from observer changes', async () => {
    const fixture = TestBed.createComponent(ScrollSpyHost);
    await fixture.whenStable();

    const fragment = fixture.nativeElement.querySelector('[dfScrollSpyFragment="two"]');
    MockIntersectionObserver.instances[0].trigger([
      {
        isIntersecting: true,
        target: fragment
      } as IntersectionObserverEntry
    ]);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const [one, two] = root.querySelectorAll<HTMLAnchorElement>('.df-scrollspy-item');
    expect(one.classList.contains('df-active')).toBe(false);
    expect(two.classList.contains('df-active')).toBe(true);
    expect(two.getAttribute('aria-current')).toBe('location');
    expect(two.classList.contains('df-scrollspy-nested-item')).toBe(true);
    expect(two.querySelector('.df-scrollspy-item-warning')).not.toBeNull();
  });

  it('announces the status through a visually hidden localized text', async () => {
    const fixture = TestBed.createComponent(ScrollSpyHost);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const [one, two] = root.querySelectorAll<HTMLAnchorElement>('.df-scrollspy-item');
    expect(one.querySelector('.df-scrollspy-item-status-label')).toBeNull();

    const icon = two.querySelector<HTMLElement>('.df-scrollspy-item-warning');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
    expect(two.querySelector('.df-scrollspy-item-status-label')?.textContent).toBe('Warning');
    expect(two.textContent).toContain('Two');
  });

  it('lets the consumer override the status text', async () => {
    const fixture = TestBed.createComponent(ScrollSpyHost);
    fixture.componentInstance.statusLabel.set('3 missing fields');
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const [, two] = root.querySelectorAll<HTMLAnchorElement>('.df-scrollspy-item');
    expect(two.querySelector('.df-scrollspy-item-status-label')?.textContent).toBe('3 missing fields');
  });

  it('applies provideDfScrollSpyConfig status labels', async () => {
    TestBed.configureTestingModule({
      providers: [provideDfScrollSpyConfig({ warningStatusLabel: 'À vérifier', errorStatusLabel: 'Erreur' })]
    });

    const fixture = TestBed.createComponent(ScrollSpyHost);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const [, two] = root.querySelectorAll<HTMLAnchorElement>('.df-scrollspy-item');
    expect(two.querySelector('.df-scrollspy-item-status-label')?.textContent).toBe('À vérifier');
  });

  it('gives the statusLabel input precedence over the config', async () => {
    TestBed.configureTestingModule({
      providers: [provideDfScrollSpyConfig({ warningStatusLabel: 'À vérifier' })]
    });

    const fixture = TestBed.createComponent(ScrollSpyHost);
    fixture.componentInstance.statusLabel.set('3 missing fields');
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const [, two] = root.querySelectorAll<HTMLAnchorElement>('.df-scrollspy-item');
    expect(two.querySelector('.df-scrollspy-item-status-label')?.textContent).toBe('3 missing fields');
  });
});
