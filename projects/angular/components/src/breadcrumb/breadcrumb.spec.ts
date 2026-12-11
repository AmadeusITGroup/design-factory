import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from './breadcrumb';

beforeEach(() => {
  vi.spyOn(window, 'matchMedia').mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn()
  } as unknown as MediaQueryList);
});

afterEach(() => vi.restoreAllMocks());

@Component({
  template: `
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item><a routerLink="/home">Home</a></df-breadcrumb-item>
      <df-breadcrumb-item><a [routerLink]="['/section']">Section</a></df-breadcrumb-item>
      <df-breadcrumb-item>Current</df-breadcrumb-item>
    </df-breadcrumb>
  `,
  imports: [DfBreadcrumb, DfBreadcrumbItem, RouterLink]
})
class BreadcrumbTestComponent {}

describe('DfBreadcrumb', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  describe('host element', () => {
    it('has df-breadcrumb class and role="navigation" on a <df-breadcrumb> element', async () => {
      const fixture = TestBed.createComponent(BreadcrumbTestComponent);
      await fixture.whenStable();

      const el = (fixture.nativeElement as HTMLElement).querySelector('df-breadcrumb')!;
      expect(el.tagName.toLowerCase()).toBe('df-breadcrumb');
      expect(el.classList.contains('df-breadcrumb')).toBe(true);
      expect(el.getAttribute('role')).toBe('navigation');
    });
  });

  describe('content projection', () => {
    it('renders correct hrefs for projected routerLink anchors', async () => {
      const fixture = TestBed.createComponent(BreadcrumbTestComponent);
      await fixture.whenStable();

      const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
      expect(anchors[0].getAttribute('href')).toBe('/home');
      expect(anchors[1].getAttribute('href')).toBe('/section');
    });

    it('sets aria-current="page" on the last element only', async () => {
      const fixture = TestBed.createComponent(BreadcrumbTestComponent);
      await fixture.whenStable();

      const items = (fixture.nativeElement as HTMLElement).querySelectorAll('[role="listitem"]');
      expect(items[0].getAttribute('aria-current')).toBeNull();
      expect(items[1].getAttribute('aria-current')).toBeNull();
      expect(items[2].getAttribute('aria-current')).toBe('page');
    });
  });
});

describe('DfBreadcrumbItem', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('has df-breadcrumb-item class on the host element', async () => {
    const fixture = TestBed.createComponent(BreadcrumbTestComponent);
    await fixture.whenStable();

    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('.df-breadcrumb-item');
    expect(items.length).toBe(3);
  });

  it('detects any projected <a>, without requiring a special attribute or directive', async () => {
    @Component({
      template: `
        <df-breadcrumb aria-label="Breadcrumb">
          <df-breadcrumb-item><a href="https://example.com">External</a></df-breadcrumb-item>
          <df-breadcrumb-item>Current</df-breadcrumb-item>
        </df-breadcrumb>
      `,
      imports: [DfBreadcrumb, DfBreadcrumbItem]
    })
    class PlainAnchorTestComponent {}

    const fixture = TestBed.createComponent(PlainAnchorTestComponent);
    await fixture.whenStable();

    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('[role="listitem"]');
    expect(items[0].getAttribute('aria-current')).toBeNull();
    expect(items[1].getAttribute('aria-current')).toBe('page');
  });

  it('detects the current page by position, so the last item gets aria-current and no trailing separator', async () => {
    @Component({
      template: `
        <df-breadcrumb aria-label="Breadcrumb">
          <df-breadcrumb-item><a routerLink="/home">Home</a></df-breadcrumb-item>
          <df-breadcrumb-item>Current</df-breadcrumb-item>
        </df-breadcrumb>
      `,
      imports: [DfBreadcrumb, DfBreadcrumbItem, RouterLink]
    })
    class LastItemWithLinkTestComponent {}

    const fixture = TestBed.createComponent(LastItemWithLinkTestComponent);
    await fixture.whenStable();

    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('[role="listitem"]');
    expect(items[0].getAttribute('aria-current')).toBeNull();
    expect(items[1].getAttribute('aria-current')).toBe('page');
    expect(items[1].querySelector('.df-breadcrumb-separator')).toBeNull();
  });

  it('hides ancestor items (all but the last two) via the df-hidden class when mobile', async () => {
    const fixture = TestBed.createComponent(BreadcrumbTestComponent);
    await fixture.whenStable();

    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('[role="listitem"]');
    expect(items[0].classList.contains('df-hidden')).toBe(true);
    expect(items[1].classList.contains('df-hidden')).toBe(false);
    expect(items[2].classList.contains('df-hidden')).toBe(false);
  });

  it('does not hide any item when there are only 2 total items', async () => {
    @Component({
      template: `
        <df-breadcrumb aria-label="Breadcrumb">
          <df-breadcrumb-item><a routerLink="/home">Home</a></df-breadcrumb-item>
          <df-breadcrumb-item>Current</df-breadcrumb-item>
        </df-breadcrumb>
      `,
      imports: [DfBreadcrumb, DfBreadcrumbItem, RouterLink]
    })
    class TwoItemsTestComponent {}

    const fixture = TestBed.createComponent(TwoItemsTestComponent);
    await fixture.whenStable();

    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('[role="listitem"]');
    expect(items[0].classList.contains('df-hidden')).toBe(false);
    expect(items[1].classList.contains('df-hidden')).toBe(false);
  });
});

describe('DfBreadcrumbLink', () => {
  @Component({
    template: `
      <df-breadcrumb aria-label="Breadcrumb">
        <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/home">Home</a></df-breadcrumb-item>
        <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/section">Section</a></df-breadcrumb-item>
        <df-breadcrumb-item>Current</df-breadcrumb-item>
      </df-breadcrumb>
    `,
    imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink, RouterLink]
  })
  class ThreeItemsTestComponent {}

  @Component({
    template: `
      <df-breadcrumb aria-label="Breadcrumb">
        <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/home">Home</a></df-breadcrumb-item>
        <df-breadcrumb-item>Current</df-breadcrumb-item>
      </df-breadcrumb>
    `,
    imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink, RouterLink]
  })
  class TwoItemsTestComponent {}

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it("shows the back-arrow icon on the second-to-last item's link when there are 3+ items", async () => {
    const fixture = TestBed.createComponent(ThreeItemsTestComponent);
    await fixture.whenStable();

    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(anchors[0].querySelector('.df-breadcrumb-back-arrow')).toBeNull();
    expect(anchors[1].querySelector('.df-breadcrumb-back-arrow')).not.toBeNull();
  });

  it('hides the back-arrow icon when there are only 2 total items', async () => {
    const fixture = TestBed.createComponent(TwoItemsTestComponent);
    await fixture.whenStable();

    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(anchors[0].querySelector('.df-breadcrumb-back-arrow')).toBeNull();
  });
});
