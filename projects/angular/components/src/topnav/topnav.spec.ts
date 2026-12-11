import { NgTemplateOutlet } from '@angular/common';
import { Component, PLATFORM_ID, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, MockInstance, test, vi } from 'vitest';
import { DfTopNav } from './topnav';
import { DfTopNavNavigation } from './navigation/topnav-navigation';
import { DfTopNavNavigationLink } from './navigation/topnav-navigation-link';
import { DfTopNavNavigationItem } from './navigation/topnav-navigation-item';
import { DfTopNavQuickActions } from './quick-actions/topnav-quick-actions';

describe('DfTopNav', () => {
  let fixture: ComponentFixture<DfTopNav>;
  let isLgSpy: MockInstance;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(DfTopNav);
    isLgSpy = vi.spyOn(fixture.componentInstance as any, 'isLg').mockReturnValue(true);
    vi.spyOn(fixture.componentInstance as any, 'isXl').mockReturnValue(true);
  });

  test('should create', async () => {
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  test('should have a header element', async () => {
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('header')).toBeTruthy();
  });

  test('should have main nav with aria-label', async () => {
    await fixture.whenStable();
    const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
    expect(nav).toBeTruthy();
    expect(nav.getAttribute('aria-label')).toBe('Main');
  });

  test('should have host class df-topnav', async () => {
    await fixture.whenStable();
    expect(fixture.nativeElement.classList.contains('df-topnav')).toBe(true);
  });

  test.each([false, true])('should not instantiate missing navigation with superheader %s', async (superheader) => {
    const updateOutlet = vi.spyOn(NgTemplateOutlet.prototype, 'ngOnChanges');
    fixture.componentRef.setInput('superheader', superheader);
    await fixture.whenStable();

    expect(updateOutlet).toHaveBeenCalledOnce();
    expect(updateOutlet.mock.contexts[0]).toHaveProperty('ngTemplateOutlet', null);
  });

  describe('mainNavAppliedStyle', () => {
    test('should use provided mainNavStyle input', async () => {
      fixture.componentRef.setInput('mainNavStyle', 'basic');
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-basic')).toBe(true);
      expect(nav.classList.contains('df-topnav-nav-mirror')).toBe(false);
    });

    test('should default to basic when no navigation elements', async () => {
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-basic')).toBe(true);
    });
  });

  describe('appliedSuperheader', () => {
    test('should use provided superheader input when set to true', async () => {
      fixture.componentRef.setInput('superheader', true);
      await fixture.whenStable();
      expect((fixture.componentInstance as any).appliedSuperheader()).toBe(true);
    });

    test('should use provided superheader input when set to false', async () => {
      fixture.componentRef.setInput('superheader', false);
      await fixture.whenStable();
      expect((fixture.componentInstance as any).appliedSuperheader()).toBe(false);
    });
  });

  describe('secondary nav style', () => {
    test('should apply basic class to secondary nav when main nav is mirror', async () => {
      fixture.componentRef.setInput('mainNavStyle', 'mirror');
      fixture.componentRef.setInput('superheader', true);
      await fixture.whenStable();
      const secondaryNav = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav')[1];
      expect(secondaryNav.classList.contains('df-topnav-nav-basic')).toBe(true);
    });

    test('should apply mirror class to secondary nav when main nav is basic', async () => {
      fixture.componentRef.setInput('mainNavStyle', 'basic');
      fixture.componentRef.setInput('superheader', true);
      await fixture.whenStable();
      const secondaryNav = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav')[1];
      expect(secondaryNav.classList.contains('df-topnav-nav-mirror')).toBe(true);
    });

    test('should default secondary nav to mirror when main nav style defaults to basic', async () => {
      fixture.componentRef.setInput('superheader', true);
      await fixture.whenStable();
      const secondaryNav = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav')[1];
      expect(secondaryNav.classList.contains('df-topnav-nav-mirror')).toBe(true);
    });
  });

  describe('border class on main nav', () => {
    test('should apply border class when basic style and no superheader', async () => {
      fixture.componentRef.setInput('mainNavStyle', 'basic');
      fixture.componentRef.setInput('superheader', false);
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-border')).toBe(true);
    });

    test('should not apply border class when mirror style', async () => {
      fixture.componentRef.setInput('mainNavStyle', 'mirror');
      fixture.componentRef.setInput('superheader', false);
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-border')).toBe(false);
    });

    test('should not apply border class when superheader is active', async () => {
      fixture.componentRef.setInput('mainNavStyle', 'basic');
      fixture.componentRef.setInput('superheader', true);
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-border')).toBe(false);
    });
  });

  describe('navExpanded', () => {
    test('should default to false', async () => {
      await fixture.whenStable();
      expect(fixture.componentInstance.navExpanded()).toBe(false);
    });

    test('should accept initial value', async () => {
      fixture.componentRef.setInput('navExpanded', true);
      await fixture.whenStable();
      expect(fixture.componentInstance.navExpanded()).toBe(true);
    });
  });

  describe('toggle menu button', () => {
    test('should not show toggle button on lg screens when there is no sidenav content', async () => {
      isLgSpy.mockReturnValue(false);
      await fixture.whenStable();
      const button = fixture.nativeElement.querySelector('button.df-topnav-toggle-button');
      expect(button).toBeNull();
    });
  });

  describe('mode input', () => {
    test('should default to sidenav', async () => {
      await fixture.whenStable();
      expect(fixture.componentInstance.mode()).toBe('sidenav');
    });

    test('should accept dropdown mode', async () => {
      fixture.componentRef.setInput('mode', 'dropdown');
      await fixture.whenStable();
      expect(fixture.componentInstance.mode()).toBe('dropdown');
    });
  });
});

describe('DfTopNav with navigation content', () => {
  @Component({
    template: `
      <df-topnav [superheader]="superheader" [mainNavStyle]="mainNavStyle" [mode]="mode">
        <df-topnav-navigation>
          @for (link of links; track link.label) {
            <df-topnav-navigation-link [label]="link.label" [routerLink]="link.routerLink" />
          }
        </df-topnav-navigation>
      </df-topnav>
    `,
    imports: [DfTopNav, DfTopNavNavigation, DfTopNavNavigationLink]
  })
  class TestHostComponent {
    links: { label: string; routerLink: string }[] = [];
    superheader?: boolean;
    mainNavStyle?: 'basic' | 'mirror';
    mode: 'sidenav' | 'dropdown' = 'sidenav';
    inAppContainer = true;

    readonly topnav = viewChild.required(DfTopNav);

    ngAfterViewInit() {
      this.topnav()['inAppContainer'].set(this.inAppContainer);
    }
  }

  let fixture: ComponentFixture<TestHostComponent>;
  let isLgSpy: MockInstance;
  let isXlSpy: MockInstance;
  let topNav: DfTopNav;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function getTopNav(): DfTopNav {
    return fixture.debugElement.children[0].componentInstance;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(TestHostComponent);
    topNav = getTopNav();
    isLgSpy = vi.spyOn(topNav as any, 'isLg').mockReturnValue(true);
    isXlSpy = vi.spyOn(topNav as any, 'isXl').mockReturnValue(true);
  });

  test('should render navigation links', async () => {
    fixture.componentInstance.links = [
      { label: 'Home', routerLink: '/home' },
      { label: 'About', routerLink: '/about' }
    ];
    await fixture.whenStable();
    const links = fixture.nativeElement.querySelectorAll('df-topnav-navigation-link');
    expect(links.length).toBe(2);
  });

  describe('appliedSuperheader auto-detection', () => {
    test('should not apply superheader when 5 or fewer links', async () => {
      fixture.componentInstance.links = Array.from({ length: 5 }, (_, i) => ({
        label: `Link ${i}`,
        routerLink: `/link-${i}`
      }));
      await fixture.whenStable();
      expect((topNav as any).appliedSuperheader()).toBe(false);
    });

    test('should apply superheader when more than 5 links', async () => {
      fixture.componentInstance.links = Array.from({ length: 6 }, (_, i) => ({
        label: `Link ${i}`,
        routerLink: `/link-${i}`
      }));
      await fixture.whenStable();
      expect((topNav as any).appliedSuperheader()).toBe(true);
    });
  });

  describe('mainNavAppliedStyle auto-detection', () => {
    test('should default to mirror when there are navigation elements and no superheader', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = false;
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-mirror')).toBe(true);
    });

    test('should default to basic when superheader is active', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = true;
      await fixture.whenStable();
      const nav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      expect(nav.classList.contains('df-topnav-nav-basic')).toBe(true);
    });
  });

  describe('superheader secondary nav', () => {
    test('should show secondary nav when superheader is active and lg', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = true;
      await fixture.whenStable();
      const navs = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav');
      expect(navs.length).toBe(2);
      expect(navs[1].getAttribute('aria-label')).toBe('Secondary');
    });

    test('should not show secondary nav when superheader is active but not lg', async () => {
      isLgSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = true;
      await fixture.whenStable();
      const navs = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav');
      expect(navs.length).toBe(1);
    });

    test('should not show secondary nav when superheader is not active', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = false;
      await fixture.whenStable();
      const navs = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav');
      expect(navs.length).toBe(1);
    });

    test('secondary nav should have opposite style to main nav', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = true;
      await fixture.whenStable();
      const navs = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav');
      // With superheader active and nav elements, mainNavAppliedStyle computes to 'basic'; secondary nav should be opposite ('mirror')
      expect(navs[1].classList.contains('df-topnav-nav-mirror')).toBe(true);
    });
  });

  describe('navigation content placement', () => {
    test('should show nav content in main nav on xl when no superheader', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = false;
      await fixture.whenStable();
      const mainNav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      const navLink = mainNav.querySelector('df-topnav-navigation-link');
      expect(navLink).toBeTruthy();
    });

    test('should not show nav content in main nav when not xl and no superheader', async () => {
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = false;
      await fixture.whenStable();
      const mainNav = fixture.nativeElement.querySelector('nav.df-topnav-nav');
      const navLink = mainNav.querySelector('df-topnav-navigation-link');
      expect(navLink).toBeNull();
    });

    test('should show nav content in secondary nav when superheader is active and lg', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.superheader = true;
      await fixture.whenStable();
      const navs = fixture.nativeElement.querySelectorAll('nav.df-topnav-nav');
      const secondaryNavLink = navs[1].querySelector('df-topnav-navigation-link');
      expect(secondaryNavLink).toBeTruthy();
    });
  });

  describe('toggle menu button with navigation', () => {
    test('should show toggle button when not lg and there are links', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      await fixture.whenStable();
      const button = fixture.nativeElement.querySelector('button.df-topnav-toggle-button');
      expect(button).toBeTruthy();
    });

    test.each(['server', 'browser'])(
      'should reserve a toggle for desktop flat links only on the server (platform: %s)',
      async (platform) => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
          providers: [provideRouter([]), { provide: PLATFORM_ID, useValue: platform }]
        });
        fixture = TestBed.createComponent(TestHostComponent);
        topNav = getTopNav();
        vi.spyOn(topNav as any, 'isLg').mockReturnValue(true);
        vi.spyOn(topNav as any, 'isXl').mockReturnValue(true);
        fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
        fixture.componentInstance.superheader = true;
        await fixture.whenStable();
        expect((topNav as any).sidenavContent()).toEqual([]);
        const buttons = fixture.nativeElement.querySelectorAll('button.df-topnav-toggle-button');
        expect(buttons.length).toBe(platform === 'server' ? 1 : 0);
      }
    );

    test('should not create a navigation toggle without an app container', async () => {
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      fixture.componentInstance.inAppContainer = false;
      await fixture.whenStable();
      const button = fixture.nativeElement.querySelector('button.df-topnav-toggle-button');
      expect(button).toBeNull();
    });

    test('toggle button should have correct aria-label', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      await fixture.whenStable();
      const button = fixture.nativeElement.querySelector('button.df-topnav-toggle-button');
      expect(button.getAttribute('aria-label')).toBe('Toggle navigation menu');
    });

    test('toggle button should show bars icon when nav is collapsed', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      await fixture.whenStable();
      const icon = fixture.nativeElement.querySelector('button.df-topnav-toggle-button > svg');
      expect(icon.getAttribute('data-icon')).toBe('bars');
      expect(icon.getAttribute('data-icon')).not.toBe('xmark');
    });

    test('toggle button should show xmark icon when nav is expanded', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      topNav.navExpanded.set(true);
      await fixture.whenStable();
      const icon = fixture.nativeElement.querySelector('button.df-topnav-toggle-button > svg');
      expect(icon.getAttribute('data-icon')).toBe('xmark');
      expect(icon.getAttribute('data-icon')).not.toBe('bars');
    });

    test('clicking toggle button should toggle navExpanded', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      await fixture.whenStable();

      expect(topNav.navExpanded()).toBe(false);
      fixture.nativeElement.querySelector('button.df-topnav-toggle-button').click();
      await fixture.whenStable();
      expect(topNav.navExpanded()).toBe(true);

      fixture.nativeElement.querySelector('button.df-topnav-toggle-button').click();
      await fixture.whenStable();
      expect(topNav.navExpanded()).toBe(false);
    });
  });

  describe('sidenavContent', () => {
    test('should return empty array when no navigation elements', async () => {
      await fixture.whenStable();
      expect((topNav as any).sidenavContent()).toEqual([]);
    });

    test('should return empty array when not in app container', async () => {
      fixture.componentInstance.inAppContainer = false;
      await fixture.whenStable();
      expect((topNav as any).sidenavContent()).toEqual([]);
    });

    test('should return links when not displaying in nav (small screens)', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.links = [
        { label: 'Home', routerLink: '/home' },
        { label: 'About', routerLink: '/about' }
      ];
      await fixture.whenStable();
      const content = (topNav as any).sidenavContent();
      expect(content.length).toBe(2);
      expect(content[0].label()).toBe('Home');
      expect(content[0].linkPath()).toBe('/home');
      expect(content[1].label()).toBe('About');
      expect(content[1].linkPath()).toBe('/about');
    });

    test('should return empty array when only links and displaying in nav (xl)', async () => {
      fixture.componentInstance.links = [
        { label: 'Home', routerLink: '/home' },
        { label: 'About', routerLink: '/about' }
      ];
      await fixture.whenStable();
      const content = (topNav as any).sidenavContent();
      expect(content).toEqual([]);
    });

    test('should return empty array in dropdown mode when displaying in nav', async () => {
      fixture.componentInstance.mode = 'dropdown';
      fixture.componentInstance.links = [
        { label: 'Home', routerLink: '/home' },
        { label: 'About', routerLink: '/about' }
      ];
      await fixture.whenStable();
      const content = (topNav as any).sidenavContent();
      expect(content).toEqual([]);
    });

    test('should return links in dropdown mode on small screens', async () => {
      isLgSpy.mockReturnValue(false);
      isXlSpy.mockReturnValue(false);
      fixture.componentInstance.mode = 'dropdown';
      fixture.componentInstance.links = [{ label: 'Home', routerLink: '/home' }];
      await fixture.whenStable();
      const content = (topNav as any).sidenavContent();
      expect(content.length).toBe(1);
    });
  });
});

describe('DfTopNav with navigation items', () => {
  @Component({
    template: `
      <df-topnav [superheader]="superheader" [mode]="mode">
        <df-topnav-navigation>
          <df-topnav-navigation-item label="Section 1" routerLink="/section1">
            <df-topnav-navigation-link label="Page 1" routerLink="/section1/page1" />
            <df-topnav-navigation-link label="Page 2" routerLink="/section1/page2" />
          </df-topnav-navigation-item>
          <df-topnav-navigation-item label="Section 2" routerLink="/section2">
            <df-topnav-navigation-link label="Page 3" routerLink="/section2/page3" />
          </df-topnav-navigation-item>
        </df-topnav-navigation>
      </df-topnav>
    `,
    imports: [DfTopNav, DfTopNavNavigation, DfTopNavNavigationItem, DfTopNavNavigationLink]
  })
  class TestHostWithItemsComponent {
    superheader?: boolean;
    mode: 'sidenav' | 'dropdown' = 'sidenav';
    readonly topnav = viewChild.required(DfTopNav);

    ngAfterViewInit() {
      this.topnav()['inAppContainer'].set(true);
    }
  }

  let fixture: ComponentFixture<TestHostWithItemsComponent>;
  let isLgSpy: MockInstance;
  let isXlSpy: MockInstance;
  let topNav: DfTopNav;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function getTopNav(): DfTopNav {
    return fixture.debugElement.children[0].componentInstance;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(TestHostWithItemsComponent);
    topNav = getTopNav();
    isLgSpy = vi.spyOn(topNav as any, 'isLg').mockReturnValue(true);
    isXlSpy = vi.spyOn(topNav as any, 'isXl').mockReturnValue(true);
  });

  test('should have sidenav content with items on small screens', async () => {
    isLgSpy.mockReturnValue(false);
    isXlSpy.mockReturnValue(false);
    await fixture.whenStable();
    const content = (topNav as any).sidenavContent();
    expect(content.length).toBe(2);
    expect(content[0].label()).toBe('Section 1');
    expect(content[0].children.length).toBe(2);
    expect(content[0].children[0].label()).toBe('Page 1');
    expect(content[0].children[0].linkPath()).toBe('/section1/page1');
    expect(content[1].label()).toBe('Section 2');
    expect(content[1].children.length).toBe(1);
  });

  test('should return all items as sidenav content on xl when items exist but none is active', async () => {
    await fixture.whenStable();
    // On xl with items and no active element, all items are shown in sidenav
    const content = (topNav as any).sidenavContent();
    expect(content.length).toBe(2);
    expect(content[0].label()).toBe('Section 1');
    expect(content[0].children.length).toBe(2);
    expect(content[1].label()).toBe('Section 2');
    expect(content[1].children.length).toBe(1);
  });
});

describe('DfTopNav effects', () => {
  @Component({
    template: `
      <df-topnav>
        <df-topnav-quick-actions />
      </df-topnav>
    `,
    imports: [DfTopNav, DfTopNavQuickActions]
  })
  class TestHostWithQuickActionsComponent {}

  let fixture: ComponentFixture<TestHostWithQuickActionsComponent>;
  let topNav: DfTopNav;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function getTopNav(): DfTopNav {
    return fixture.debugElement.children[0].componentInstance;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    // Override DfTopNavQuickActions to remove DfDrawer dependency
    TestBed.overrideComponent(DfTopNavQuickActions, {
      remove: {
        imports: [
          // need dynamic import to get DfDrawer
        ]
      }
    });
    fixture = TestBed.createComponent(TestHostWithQuickActionsComponent);
    topNav = getTopNav();
    vi.spyOn(topNav as any, 'isLg').mockReturnValue(true);
    vi.spyOn(topNav as any, 'isXl').mockReturnValue(true);
  });

  test('effect should close quick actions menu when navExpanded becomes true', async () => {
    await fixture.whenStable();
    const navActions = (topNav as any).navActions();
    expect(navActions).toBeTruthy();
    navActions['menuExpanded'].set(true);
    await fixture.whenStable();
    topNav.navExpanded.set(true);
    await fixture.whenStable();
    expect(navActions['menuExpanded']()).toBe(false);
  });

  test('effect should close navExpanded when quick actions menuExpanded becomes true', async () => {
    await fixture.whenStable();
    const navActions = (topNav as any).navActions();
    expect(navActions).toBeTruthy();
    topNav.navExpanded.set(true);
    await fixture.whenStable();
    navActions['menuExpanded'].set(true);
    await fixture.whenStable();
    expect(topNav.navExpanded()).toBe(false);
  });
});

describe('DfTopNav dropdown mode nesting warning', () => {
  @Component({
    template: `
      <df-topnav mode="dropdown">
        <df-topnav-navigation>
          <df-topnav-navigation-item label="Section 1" routerLink="/section1">
            <df-topnav-navigation-item label="Nested Section" routerLink="/section1/nested">
              <df-topnav-navigation-link label="Page 1" routerLink="/section1/nested/page1" />
            </df-topnav-navigation-item>
          </df-topnav-navigation-item>
        </df-topnav-navigation>
      </df-topnav>
    `,
    imports: [DfTopNav, DfTopNavNavigation, DfTopNavNavigationItem, DfTopNavNavigationLink]
  })
  class TestHostDeepNestingComponent {}

  @Component({
    template: `
      <df-topnav mode="dropdown">
        <df-topnav-navigation>
          <df-topnav-navigation-item label="Section 1" routerLink="/section1">
            <df-topnav-navigation-link label="Page 1" routerLink="/section1/page1" />
          </df-topnav-navigation-item>
        </df-topnav-navigation>
      </df-topnav>
    `,
    imports: [DfTopNav, DfTopNavNavigation, DfTopNavNavigationItem, DfTopNavNavigationLink]
  })
  class TestHostShallowNestingComponent {}

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('should warn when navigation items are nested more than 2 levels deep in dropdown mode', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    const fixture = TestBed.createComponent(TestHostDeepNestingComponent);
    const topNav: DfTopNav = fixture.debugElement.children[0].componentInstance;
    vi.spyOn(topNav as any, 'isLg').mockReturnValue(true);
    vi.spyOn(topNav as any, 'isXl').mockReturnValue(true);
    await fixture.whenStable();
    expect(warnSpy).toHaveBeenCalledWith(
      'DfTopNav: Navigation with a nesting level greater than 2 is not supported in dropdown mode and may lead to unexpected behaviors.'
    );
  });

  test('should not warn when navigation items are only 2 levels deep in dropdown mode', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    const fixture = TestBed.createComponent(TestHostShallowNestingComponent);
    const topNav: DfTopNav = fixture.debugElement.children[0].componentInstance;
    vi.spyOn(topNav as any, 'isLg').mockReturnValue(true);
    vi.spyOn(topNav as any, 'isXl').mockReturnValue(true);
    await fixture.whenStable();
    expect(warnSpy).not.toHaveBeenCalled();
  });
});
