import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { DfSidenavComponent } from './sidenav';
import { DfSideNavInputNode, DfSidenavInput } from './sidenav-input';

@Component({
  template: `
    <df-sidenav-input
      [items]="items()"
      [className]="className()"
      [searchable]="searchable()"
      [resizable]="resizable()"
      [collapsible]="collapsible()"
      [enableMobile]="enableMobile()"
      [disableInitialAutoCollapse]="disableInitialAutoCollapse()"
      [disableInitialDesktopAutoScroll]="disableInitialDesktopAutoScroll()"
    />
  `,
  imports: [DfSidenavInput]
})
class TestHostComponent {
  readonly items = signal<DfSideNavInputNode[]>([
    {
      label: 'Section 1',
      children: [{ label: 'Page 1', linkPath: '/page-1' }]
    },
    { label: 'External Link', linkPath: 'https://example.com', active: true, external: true }
  ]);
  readonly searchable = signal(false);
  readonly className = signal('');
  readonly resizable = signal(false);
  readonly collapsible = signal(true);
  readonly enableMobile = signal(true);
  readonly disableInitialAutoCollapse = signal(false);
  readonly disableInitialDesktopAutoScroll = signal(false);
  readonly sidenavInput = viewChild.required(DfSidenavInput);
}

describe('DfSidenavInput', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;

  function getInnerSidenav(): DfSidenavComponent {
    return component.sidenavInput()['_sidenav']();
  }

  beforeEach(() => {
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (Windows NT 10.0; Win64; x64)');

    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('should render sidenav items and links from the input data', async () => {
    await fixture.whenStable();

    const items = fixture.nativeElement.querySelectorAll('df-sidenav-item');
    const links = fixture.nativeElement.querySelectorAll('df-sidenav-link');
    const anchors = fixture.nativeElement.querySelectorAll('a');
    const itemButton = fixture.nativeElement.querySelector('df-sidenav-item button');

    expect(items.length).toBe(1);
    expect(links.length).toBe(2);
    expect(itemButton.getAttribute('aria-label')).toBe('Section 1');
    expect(anchors[0].getAttribute('aria-label')).toBe('Page 1');
    expect(anchors[1].getAttribute('aria-label')).toBe('External Link');
    expect(anchors[0].getAttribute('href')).toBe('/page-1');
    expect(anchors[1].getAttribute('href')).toBe('https://example.com');
    expect(anchors[1].getAttribute('target')).toBe('_blank');
    expect(anchors[1].classList.contains('df-link-external')).toBe(true);
    expect(anchors[1].getAttribute('aria-current')).toBe('page');
  });

  test('should forward wrapper inputs to the underlying sidenav', async () => {
    component.searchable.set(true);
    component.resizable.set(true);
    component.collapsible.set(false);
    component.enableMobile.set(false);
    component.disableInitialAutoCollapse.set(true);
    component.disableInitialDesktopAutoScroll.set(true);

    await fixture.whenStable();

    const sidenav = getInnerSidenav();

    expect(sidenav.searchable()).toBe(true);
    expect(sidenav.resizable()).toBe(true);
    expect(sidenav.collapsible()).toBe(false);
    expect(sidenav.enableMobile()).toBe(false);
    expect(sidenav.disableInitialAutoCollapse()).toBe(true);
    expect(sidenav.disableInitialDesktopAutoScroll()).toBe(true);
  });

  test('should proxy minimize state and toggle calls to the underlying sidenav', async () => {
    await fixture.whenStable();

    const sidenav = getInnerSidenav();
    vi.spyOn(sidenav as any, 'isSmallScreen').mockReturnValue(false);
    vi.spyOn(sidenav as any, 'isMediumScreen').mockReturnValue(false);
    vi.spyOn(sidenav as any, 'isLargeUpScreen').mockReturnValue(true);

    expect(component.sidenavInput().isMinimized()).toBe(sidenav.isMinimized());

    component.sidenavInput().toggleMinimize(true);
    await fixture.whenStable();
    expect(component.sidenavInput().isMinimized()).toBe(true);

    component.sidenavInput().toggleMinimize(false);
    await fixture.whenStable();
    expect(component.sidenavInput().isMinimized()).toBe(false);
  });

  test('should have no custom class by default and allow user override', async () => {
    await fixture.whenStable();

    const host = fixture.nativeElement.querySelector('df-sidenav');
    expect(host.classList.contains('custom-sidenav-theme')).toBe(false);

    component.className.set('custom-sidenav-theme');
    await fixture.whenStable();

    expect(host.classList.contains('custom-sidenav-theme')).toBe(true);
  });
});

@Component({
  template: `<df-sidenav-input [items]="items" />`,
  imports: [DfSidenavInput]
})
class RouterFreeInputComponent {
  readonly items: DfSideNavInputNode[] = [
    { label: 'Documentation', linkPath: '/documentation', linkMode: 'href', active: true }
  ];
}

describe('DfSidenavInput - router-free href links', () => {
  afterEach(() => vi.restoreAllMocks());

  test('forwards linkMode without Router providers', async () => {
    TestBed.configureTestingModule({});
    const fixture = TestBed.createComponent(RouterFreeInputComponent);

    await fixture.whenStable();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('href')).toBe('/documentation');
    expect(anchor.getAttribute('target')).toBeNull();
    expect(anchor.classList).not.toContain('df-link-external');
    expect(anchor.getAttribute('aria-current')).toBe('page');
  });
});
