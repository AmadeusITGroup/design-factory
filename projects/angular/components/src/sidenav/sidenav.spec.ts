import { Component, PLATFORM_ID, signal, viewChild, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { afterEach, beforeEach, describe, expect, MockInstance, test, vi } from 'vitest';
import { DfSidenavComponent } from './sidenav';
import { DfSidenavItemComponent } from './sidenav-item/sidenav-item.component';
import { DfSidenavLinkComponent } from './sidenav-link/sidenav-link.component';

@Component({
  template: `
    <df-sidenav
      [disableInitialAutoCollapse]="disableInitialAutoCollapse()"
      [disableInitialDesktopAutoScroll]="disableInitialDesktopAutoScroll()"
    >
      <df-sidenav-item label="Item 1">
        <df-sidenav-link label="Subitem 1.1" linkPath="." />
      </df-sidenav-item>
      <df-sidenav-item label="Item 2">
        <df-sidenav-link label="Subitem 2.1" linkPath="/subitem-2-1" />
      </df-sidenav-item>
      <df-sidenav-link label="Link 1" linkPath="." />
    </df-sidenav>
  `,
  imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent]
})
class MockComponent {
  readonly disableInitialAutoCollapse = signal(false);
  readonly disableInitialDesktopAutoScroll = signal(false);
  readonly sidenavItem = viewChildren(DfSidenavItemComponent);
  readonly sidenavLink = viewChildren(DfSidenavLinkComponent);
  readonly sidenav = viewChild.required(DfSidenavComponent);
}

@Component({
  template: `
    <df-sidenav>
      <df-sidenav-item label="Item 1">
        <df-sidenav-item label="Subitem 1.1">
          <df-sidenav-link label="Link 1.1.1" linkPath="." />
        </df-sidenav-item>
      </df-sidenav-item>
      <df-sidenav-item label="Item 2">
        <df-sidenav-link label="Link 2.1" linkPath="/other" />
      </df-sidenav-item>
    </df-sidenav>
  `,
  imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent]
})
class MockNestedComponent {
  readonly sidenavItem = viewChildren(DfSidenavItemComponent);
  readonly sidenav = viewChild.required(DfSidenavComponent);
}

describe('DfSidenavComponent', () => {
  let component: MockComponent;
  let fixture: ComponentFixture<MockComponent>;
  let router: Router;
  let isSmallScreenSpy: MockInstance;
  let isMediumScreenSpy: MockInstance;
  let isLargeUpScreenSpy: MockInstance;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '.', component: MockComponent }])]
    });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(MockComponent);
    component = fixture.componentInstance;
    isSmallScreenSpy = vi.spyOn(component.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    isMediumScreenSpy = vi.spyOn(component.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    isLargeUpScreenSpy = vi.spyOn(component.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
  });

  test('should minimize sidenav', async () => {
    await fixture.whenStable();
    expect(component.sidenav().isMinimized()).toBe(false);
    component.sidenav().toggleMinimize();
    expect(component.sidenav().isMinimized()).toBe(true);
  });

  test('should expose the label as data-label instead of a native title', async () => {
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const labels = Array.from<HTMLElement>(root.querySelectorAll('.df-sidenav-label'));
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      expect(label.getAttribute('data-label')).toBe(label.textContent.trim());
      expect(label.hasAttribute('title')).toBe(false);
    }
    const buttons = Array.from<HTMLElement>(root.querySelectorAll('.df-sidenav-button'));
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) {
      const label = button.querySelector('.df-sidenav-label');
      expect(button.getAttribute('aria-label')).toBe(label?.textContent.trim());
    }
    // minimized: the label spans are gone but the buttons still carry their accessible name
    component.sidenav().toggleMinimize();
    await fixture.whenStable();
    expect(root.querySelectorAll('.df-sidenav-label').length).toBe(0);
    for (const button of Array.from<HTMLElement>(root.querySelectorAll('.df-sidenav-button'))) {
      expect(button.getAttribute('aria-label')).toBeTruthy();
    }
  });

  test('should minimize sidenav on small screens when the link is clicked', async () => {
    isSmallScreenSpy.mockReturnValue(true);
    isMediumScreenSpy.mockReturnValue(false);
    isLargeUpScreenSpy.mockReturnValue(false);

    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(true);

    component.sidenav().toggleMinimize();
    expect(component.sidenav().isMinimized()).toBe(false);

    fixture.nativeElement.querySelector('a').click();
    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(true);
  });

  test('should NOT minimize sidenav on lg screens when the link is clicked', async () => {
    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(false);

    fixture.nativeElement.querySelector('a').click();
    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(false);
  });

  test('should detect active link when navigated to route', async () => {
    await fixture.whenStable();
    await router.navigate(['/']);

    expect(component.sidenavLink()[0]['desktopInstance']()?.isActiveLink()).toBe(true);
    expect(component.sidenavItem()[0]['desktopInstance']()?.['hasActiveLinks']()).toBe(true);

    expect(component.sidenavLink()[1]['desktopInstance']()?.isActiveLink()).toBe(false);
    expect(component.sidenavItem()[1]['desktopInstance']()?.['hasActiveLinks']()).toBe(false);
  });

  test('should uncollapse the path to an active link when navigating to it', async () => {
    await fixture.whenStable();
    component.sidenavItem().forEach((item) => item.collapsed.set(true));

    await router.navigate(['/']);

    component.sidenav().toggleMinimize();
    // effects are async
    await fixture.whenStable();

    expect(component.sidenavItem()[0]['desktopInstance']()?.collapsed()).toBe(true);
    expect(component.sidenavItem()[1]['desktopInstance']()?.collapsed()).toBe(true);

    component.sidenav().toggleMinimize();
    // effects are async
    await fixture.whenStable();

    expect(component.sidenavItem()[0]['desktopInstance']()?.collapsed()).toBe(false);
    expect(component.sidenavItem()[1]['desktopInstance']()?.collapsed()).toBe(true);
  });

  test('should restore the user collapsed state after clearing the search', async () => {
    await fixture.whenStable();
    const [item1, item2] = component.sidenavItem();
    const desktop1 = item1['desktopInstance']()!;
    const desktop2 = item2['desktopInstance']()!;
    item1.collapsed.set(true);
    item2.collapsed.set(false);
    await fixture.whenStable();

    component.sidenav()['searchTerm'].set('Subitem');
    await fixture.whenStable();

    // matching items are displayed expanded, without touching the user state
    expect(desktop1['displayCollapsed']()).toBe(false);
    expect(desktop2['displayCollapsed']()).toBe(false);
    expect(item1.collapsed()).toBe(true);

    // toggling while searching only affects the search state
    desktop2.toggleCollapse();
    await fixture.whenStable();
    expect(desktop2['displayCollapsed']()).toBe(true);
    expect(item2.collapsed()).toBe(false);

    component.sidenav()['searchTerm'].set('');
    await fixture.whenStable();

    expect(desktop1['displayCollapsed']()).toBe(true);
    expect(desktop2['displayCollapsed']()).toBe(false);
    expect(item1.collapsed()).toBe(true);
    expect(item2.collapsed()).toBe(false);
  });

  test('should hide sidenav on the small screen when minimized', async () => {
    isSmallScreenSpy.mockReturnValue(true);
    isMediumScreenSpy.mockReturnValue(false);
    isLargeUpScreenSpy.mockReturnValue(false);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).toContain('df-hidden');
    component.sidenav().toggleMinimize();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).not.toContain('df-hidden');
  });

  test('should always show sidenav on the medium and large screens', async () => {
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).not.toContain('df-hidden');

    component.sidenav().toggleMinimize();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).not.toContain('df-hidden');
  });
});

describe('DfSidenavComponent - Mobile', () => {
  let component: MockComponent;
  let fixture: ComponentFixture<MockComponent>;
  let router: Router;
  let isSmallScreenSpy: MockInstance;
  let isMediumScreenSpy: MockInstance;
  let isLargeUpScreenSpy: MockInstance;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    // Mock mobile user agent before component initialization
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (Linux; Android 12; Pixel 6)');

    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '.', component: MockComponent }])]
    });

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(MockComponent);
    component = fixture.componentInstance;
    isSmallScreenSpy = vi.spyOn(component.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    isMediumScreenSpy = vi.spyOn(component.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    isLargeUpScreenSpy = vi.spyOn(component.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  test('should render mobile components instead of desktop', async () => {
    await fixture.whenStable();
    expect(component.sidenavItem()[0]['mobileInstance']()).toBeDefined();
    expect(component.sidenavItem()[0]['desktopInstance']()).toBeUndefined();
  });

  test('should expose the label as data-label without a native title on mobile', async () => {
    await fixture.whenStable();
    // expand sidenav as it is minimized by default on mobile
    component.sidenav().toggleMinimize();
    await fixture.whenStable();
    const labels = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.df-sidenav-label'));
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      expect(label.getAttribute('data-label')).toBe(label.textContent.trim());
      expect(label.hasAttribute('title')).toBe(false);
    }
  });

  test('should change the current panel to the correct one on mobile', async () => {
    await fixture.whenStable();
    expect(component.sidenav()['mobileNavigationStack']()).toEqual([]);
    const parent = component.sidenav()['allItems']()[0];
    component.sidenav().navigateToChildren(parent);
    expect(component.sidenav()['mobileNavigationStack']()).toEqual([parent]);

    component.sidenav().navigateBack();
    expect(component.sidenav()['mobileNavigationStack']()).toEqual([]);
  });

  test('should minimize sidenav on small screens when the link is clicked', async () => {
    isSmallScreenSpy.mockReturnValue(true);
    isMediumScreenSpy.mockReturnValue(false);
    isLargeUpScreenSpy.mockReturnValue(false);

    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(true);

    // expand sidenav as it is minimized by default on mobile
    component.sidenav().toggleMinimize();
    expect(component.sidenav().isMinimized()).toBe(false);

    fixture.nativeElement.querySelector('a').click();
    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(true);
  });

  test('should NOT minimize sidenav on lg screens when the link is clicked', async () => {
    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(true);

    // expand sidenav as it is minimized by default on mobile
    component.sidenav().toggleMinimize();
    await fixture.whenStable();
    expect(component.sidenav().isMinimized()).toBe(false);

    fixture.nativeElement.querySelector('a').click();
    await fixture.whenStable();

    expect(component.sidenav().isMinimized()).toBe(false);
  });

  test('should navigate to the active item on mobile', async () => {
    await fixture.whenStable();
    expect(component.sidenav()['mobileNavigationStack']()).toEqual([]);

    await router.navigate(['/']);
    await fixture.whenStable();

    expect(component.sidenavItem().map((item) => item.collapsed())).toEqual([false, true]);
    component.sidenav()['navigateToActiveItem']();
    expect(component.sidenav()['mobileNavigationStack']()).toEqual([component.sidenav()['allItems']()[0]]);
  });

  test('should hide sidenav on small screen when minimized', async () => {
    isSmallScreenSpy.mockReturnValue(true);
    isMediumScreenSpy.mockReturnValue(false);
    isLargeUpScreenSpy.mockReturnValue(false);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).toContain('df-hidden');

    component.sidenav().toggleMinimize();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).not.toContain('df-hidden');
  });

  test('should always show sidenav on the medium and large screens', async () => {
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).not.toContain('df-hidden');

    component.sidenav().toggleMinimize();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-sidenav').classList).not.toContain('df-hidden');
  });
});

describe('DfSidenavComponent - initial navigation', () => {
  let component: MockComponent;
  let fixture: ComponentFixture<MockComponent>;
  let router: Router;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '.', component: MockComponent },
          { path: 'subitem-2-1', component: MockComponent }
        ])
      ]
    });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(MockComponent);
    component = fixture.componentInstance;
    vi.spyOn(component.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    vi.spyOn(component.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    vi.spyOn(component.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
  });

  test('should collapse all items and expand only the parent of the active link', async () => {
    await router.navigate(['/']);
    await fixture.whenStable();

    // Item 1 should be expanded (parent of active Subitem 1.1 with linkPath=".")
    expect(component.sidenavItem()[0]['desktopInstance']()?.collapsed()).toBe(false);
    // Item 2 should be collapsed (no active child)
    expect(component.sidenavItem()[1]['desktopInstance']()?.collapsed()).toBe(true);
  });

  test('should scroll the active link into view', async () => {
    await fixture.whenStable();

    const scrollToSpy = vi.fn();
    const containerElement = fixture.nativeElement.querySelector('.df-sidenav-body');
    containerElement.scrollTo = scrollToSpy;

    await router.navigate(['/']);
    await fixture.whenStable();

    expect(scrollToSpy).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'instant' }));
  });

  test('should not collapse items when there is no active link', async () => {
    await fixture.whenStable();

    // No navigation, no active links — items should be in default state (not collapsed)
    expect(component.sidenavItem()[0]['desktopInstance']()?.collapsed()).toBe(false);
    expect(component.sidenavItem()[1]['desktopInstance']()?.collapsed()).toBe(false);
  });

  test('should destroy the effect after the first active link is handled', async () => {
    await router.navigate(['/']);
    await fixture.whenStable();

    // After first handling: Item 1 expanded, Item 2 collapsed
    expect(component.sidenavItem()[0]['desktopInstance']()?.collapsed()).toBe(false);
    expect(component.sidenavItem()[1]['desktopInstance']()?.collapsed()).toBe(true);

    // Manually expand both items
    component.sidenavItem()[0].collapsed.set(false);
    component.sidenavItem()[1].collapsed.set(false);
    await fixture.whenStable();

    // Navigate to a different route that activates a different link
    await router.navigate(['/subitem-2-1']);
    await fixture.whenStable();

    // Since the effect was destroyed, items should remain as manually set
    expect(component.sidenavItem()[0]['desktopInstance']()?.collapsed()).toBe(false);
    expect(component.sidenavItem()[1]['desktopInstance']()?.collapsed()).toBe(false);
  });

  test.each([
    { platform: 'server', disableAutoScroll: false },
    { platform: 'server', disableAutoScroll: true },
    { platform: 'browser', disableAutoScroll: true }
  ])(
    'should collapse on $platform with disableInitialDesktopAutoScroll=$disableAutoScroll without scrolling',
    async ({ platform, disableAutoScroll }) => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideRouter([{ path: '.', component: MockComponent }]),
          { provide: PLATFORM_ID, useValue: platform }
        ]
      });
      const initialFixture = TestBed.createComponent(MockComponent);
      const initialComponent = initialFixture.componentInstance;
      initialComponent.disableInitialDesktopAutoScroll.set(disableAutoScroll);
      vi.spyOn(initialComponent.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
      await initialFixture.whenStable();
      const scrollTo = vi.spyOn(initialFixture.nativeElement.querySelector('.df-sidenav-body'), 'scrollTo');

      await TestBed.inject(Router).navigate(['/']);
      await initialFixture.whenStable();

      expect(initialComponent.sidenavItem().map((item) => item.collapsed())).toEqual([false, true]);
      expect(scrollTo).not.toHaveBeenCalled();
    }
  );

  test('should preserve inactive sections when initial collapsing is disabled but still scroll', async () => {
    component.disableInitialAutoCollapse.set(true);
    await fixture.whenStable();
    const scrollTo = vi.spyOn(fixture.nativeElement.querySelector('.df-sidenav-body'), 'scrollTo');

    await router.navigate(['/']);
    await fixture.whenStable();

    expect(component.sidenavItem().map((item) => item.collapsed())).toEqual([false, false]);
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'instant' }));
  });

  test('should expand all ancestors in a nested item hierarchy', async () => {
    const nestedFixture = TestBed.createComponent(MockNestedComponent);
    const nestedComponent = nestedFixture.componentInstance;
    vi.spyOn(nestedComponent.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    vi.spyOn(nestedComponent.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    vi.spyOn(nestedComponent.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);

    await router.navigate(['/']);
    await nestedFixture.whenStable();

    const items = nestedComponent.sidenavItem();
    // Item 1: expanded (ancestor of active Link 1.1.1)
    expect(items[0]['desktopInstance']()?.collapsed()).toBe(false);
    // Subitem 1.1: expanded (direct parent of active Link 1.1.1)
    expect(items[1]['desktopInstance']()?.collapsed()).toBe(false);
    // Item 2: collapsed (no active child)
    expect(items[2]['desktopInstance']()?.collapsed()).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Shared anchor attribute helper
// ---------------------------------------------------------------------------

function getAnchor(el: HTMLElement): HTMLAnchorElement {
  return el.querySelector('a')!;
}

// ---------------------------------------------------------------------------
// Router link vs external link – Desktop
// ---------------------------------------------------------------------------

@Component({
  selector: 'app-link-modes-desktop',
  template: `
    <df-sidenav>
      <df-sidenav-link label="Router Link" linkPath="/router-path" [active]="routerActiveOverride()" />
      <df-sidenav-link label="External Link" linkPath="https://example.com" [external]="true" [active]="active()" />
      <df-sidenav-link label="External Override" linkPath="https://example.com/override" linkMode="href" external />
    </df-sidenav>
  `,
  imports: [DfSidenavComponent, DfSidenavLinkComponent]
})
class LinkModesDesktopComponent {
  readonly sidenav = viewChild.required(DfSidenavComponent);
  readonly links = viewChildren(DfSidenavLinkComponent);
  readonly active = signal(false);
  readonly routerActiveOverride = signal<boolean | undefined>(undefined);
}

describe('DfSidenavLinkComponent - router vs external (desktop)', () => {
  let fixture: ComponentFixture<LinkModesDesktopComponent>;
  let component: LinkModesDesktopComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(LinkModesDesktopComponent);
    component = fixture.componentInstance;
    vi.spyOn(component.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    vi.spyOn(component.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    vi.spyOn(component.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
  });

  afterEach(() => vi.restoreAllMocks());

  test('router link href is set by the router and has no aria-current when inactive', async () => {
    await fixture.whenStable();
    const routerLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[0] as HTMLElement;
    const anchor = getAnchor(routerLinkEl);
    expect(anchor).toBeTruthy();
    // RouterLink resolves and sets href to the serialized path
    expect(anchor.getAttribute('href')).toBe('/router-path');
    // no aria-current when inactive
    expect(anchor.getAttribute('aria-current')).toBeNull();
  });

  test('external link renders as plain <a href> with correct href', async () => {
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);
    expect(anchor).toBeTruthy();
    expect(anchor.getAttribute('href')).toBe('https://example.com');
    // no routerLink directive attributes
    expect(anchor.hasAttribute('ng-reflect-router-link')).toBe(false);
  });

  test('external input takes precedence over linkMode', async () => {
    await fixture.whenStable();
    const overrideLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[2] as HTMLElement;
    const anchor = getAnchor(overrideLinkEl);

    expect(anchor.getAttribute('href')).toBe('https://example.com/override');
    expect(anchor.getAttribute('target')).toBe('_blank');
    expect(anchor.classList).toContain('df-link-external');
  });

  test('external link has no aria-current when active is false', async () => {
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);
    expect(anchor.getAttribute('aria-current')).toBeNull();
    expect(anchor.classList).not.toContain('df-sidenav-active-level');
  });

  test('external link has aria-current="page" and active class when active is true', async () => {
    component.active.set(true);
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);
    expect(anchor.getAttribute('aria-current')).toBe('page');
    expect(anchor.classList).toContain('df-sidenav-active-level');
  });

  test('external link active class updates reactively when active changes', async () => {
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);

    expect(anchor.classList).not.toContain('df-sidenav-active-level');

    component.active.set(true);
    await fixture.whenStable();
    expect(anchor.classList).toContain('df-sidenav-active-level');

    component.active.set(false);
    await fixture.whenStable();
    expect(anchor.classList).not.toContain('df-sidenav-active-level');
  });

  test('router link active class can be overridden by explicit active input', async () => {
    await fixture.whenStable();
    const routerLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[0] as HTMLElement;
    const anchor = getAnchor(routerLinkEl);

    expect(anchor.classList).not.toContain('df-sidenav-active-level');

    component.routerActiveOverride.set(true);
    await fixture.whenStable();
    expect(anchor.classList).toContain('df-sidenav-active-level');
    expect(anchor.getAttribute('aria-current')).toBe('page');

    component.routerActiveOverride.set(false);
    await fixture.whenStable();
    expect(anchor.classList).not.toContain('df-sidenav-active-level');
    expect(anchor.getAttribute('aria-current')).toBeNull();
  });

  test('parent item has active children when external link active is true', async () => {
    @Component({
      template: `
        <df-sidenav>
          <df-sidenav-item label="Section">
            <df-sidenav-link label="External" linkPath="https://example.com" [external]="true" [active]="active()" />
          </df-sidenav-item>
        </df-sidenav>
      `,
      imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent]
    })
    class NestedExternalComponent {
      readonly sidenav = viewChild.required(DfSidenavComponent);
      readonly item = viewChild.required(DfSidenavItemComponent);
      readonly active = signal(false);
    }

    const nestedFixture = TestBed.createComponent(NestedExternalComponent);
    const nestedComponent = nestedFixture.componentInstance;
    vi.spyOn(nestedComponent.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    vi.spyOn(nestedComponent.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    vi.spyOn(nestedComponent.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
    await nestedFixture.whenStable();

    expect(nestedComponent.item()['desktopInstance']()?.['hasActiveChildren']()).toBe(false);

    nestedComponent.active.set(true);
    await nestedFixture.whenStable();

    expect(nestedComponent.item()['desktopInstance']()?.['hasActiveChildren']()).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Router link vs external link – Mobile
// ---------------------------------------------------------------------------

@Component({
  selector: 'app-link-modes-mobile',
  template: `
    <df-sidenav>
      <df-sidenav-link label="Router Link" linkPath="/router-path" [active]="routerActiveOverride()" />
      <df-sidenav-link label="External Link" linkPath="https://example.com" [external]="true" [active]="active()" />
      <df-sidenav-link label="External Override" linkPath="https://example.com/override" linkMode="href" external />
    </df-sidenav>
  `,
  imports: [DfSidenavComponent, DfSidenavLinkComponent]
})
class LinkModesMobileComponent {
  readonly sidenav = viewChild.required(DfSidenavComponent);
  readonly links = viewChildren(DfSidenavLinkComponent);
  readonly active = signal(false);
  readonly routerActiveOverride = signal<boolean | undefined>(undefined);
}

describe('DfSidenavLinkComponent - router vs external (mobile)', () => {
  let fixture: ComponentFixture<LinkModesMobileComponent>;
  let component: LinkModesMobileComponent;

  beforeEach(() => {
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (Linux; Android 12; Pixel 6)');
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(LinkModesMobileComponent);
    component = fixture.componentInstance;
    vi.spyOn(component.sidenav() as any, 'isSmallScreen').mockReturnValue(false);
    vi.spyOn(component.sidenav() as any, 'isMediumScreen').mockReturnValue(false);
    vi.spyOn(component.sidenav() as any, 'isLargeUpScreen').mockReturnValue(true);
  });

  afterEach(() => vi.restoreAllMocks());

  test('mobile external link renders as plain <a href> with correct href', async () => {
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);
    expect(anchor).toBeTruthy();
    expect(anchor.getAttribute('href')).toBe('https://example.com');
    expect(anchor.hasAttribute('ng-reflect-router-link')).toBe(false);
  });

  test('mobile external link has no aria-current when active is false', async () => {
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);
    expect(anchor.getAttribute('aria-current')).toBeNull();
    expect(anchor.classList).not.toContain('df-sidenav-active-level');
  });

  test('mobile external link has aria-current="page" and active class when active is true', async () => {
    component.active.set(true);
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);
    expect(anchor.getAttribute('aria-current')).toBe('page');
    expect(anchor.classList).toContain('df-sidenav-active-level');
  });

  test('mobile external link active class updates reactively when active changes', async () => {
    await fixture.whenStable();
    const externalLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[1] as HTMLElement;
    const anchor = getAnchor(externalLinkEl);

    expect(anchor.classList).not.toContain('df-sidenav-active-level');

    component.active.set(true);
    await fixture.whenStable();
    expect(anchor.classList).toContain('df-sidenav-active-level');

    component.active.set(false);
    await fixture.whenStable();
    expect(anchor.classList).not.toContain('df-sidenav-active-level');
  });

  test('mobile router link active class can be overridden by explicit active input', async () => {
    await fixture.whenStable();
    const routerLinkEl = fixture.nativeElement.querySelectorAll('df-sidenav-link')[0] as HTMLElement;
    const anchor = getAnchor(routerLinkEl);

    expect(anchor.classList).not.toContain('df-sidenav-active-level');

    component.routerActiveOverride.set(true);
    await fixture.whenStable();
    expect(anchor.classList).toContain('df-sidenav-active-level');
    expect(anchor.getAttribute('aria-current')).toBe('page');

    component.routerActiveOverride.set(false);
    await fixture.whenStable();
    expect(anchor.classList).not.toContain('df-sidenav-active-level');
    expect(anchor.getAttribute('aria-current')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Router-free href links
// ---------------------------------------------------------------------------

@Component({
  template: `
    <df-sidenav>
      <df-sidenav-link linkMode="href" linkPath="/documentation" label="Documentation" [active]="true" />
    </df-sidenav>
  `,
  imports: [DfSidenavComponent, DfSidenavLinkComponent]
})
class RouterFreeHrefLinkComponent {}

describe('DfSidenavLinkComponent - router-free href links', () => {
  afterEach(() => vi.restoreAllMocks());

  test('renders a same-tab desktop anchor without Router providers', async () => {
    TestBed.configureTestingModule({});
    const fixture = TestBed.createComponent(RouterFreeHrefLinkComponent);

    await fixture.whenStable();

    const anchor = getAnchor(fixture.nativeElement.querySelector('df-sidenav-link'));
    expect(anchor.getAttribute('href')).toBe('/documentation');
    expect(anchor.getAttribute('target')).toBeNull();
    expect(anchor.classList).not.toContain('df-link-external');
    expect(anchor.getAttribute('aria-current')).toBe('page');
  });

  test('renders a same-tab mobile anchor without Router providers', async () => {
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (Linux; Android 12; Pixel 6)');
    TestBed.configureTestingModule({});
    const fixture = TestBed.createComponent(RouterFreeHrefLinkComponent);

    await fixture.whenStable();

    const anchor = getAnchor(fixture.nativeElement.querySelector('df-sidenav-link'));
    expect(anchor.getAttribute('href')).toBe('/documentation');
    expect(anchor.getAttribute('target')).toBeNull();
    expect(anchor.classList).not.toContain('df-link-external');
    expect(anchor.getAttribute('aria-current')).toBe('page');
  });
});
