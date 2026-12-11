import { Component, input, model, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, MockInstance, test, vi } from 'vitest';
import { DfTopNavQuickActions } from './topnav-quick-actions';
import { DfTopNavQuickActionButton, DfTopNavQuickActionButtonContent } from './topnav-quick-action-button';
import { DfDrawer } from '@design-factory/angular/drawer';
import { DfAppContainer } from '../app-container';
import { DfTopNav } from '../topnav';

@Component({
  selector: 'df-drawer',
  template: '<ng-content />'
})
class MockDfDrawer {
  readonly className = input('');
  readonly visible = model(false);
  readonly focusOnInit = input(true);
  readonly keepInDom = input(true);
  readonly container = input<HTMLElement | null>(null);
  readonly size = input<number | null>(300);
  readonly backdrop = input(true);
  readonly bodyScroll = input(false);
  readonly animated = input(true);
  readonly backdropAnimated = input(true);
  close = vi.fn();
}

function overrideDrawer() {
  TestBed.overrideComponent(DfTopNavQuickActions, {
    remove: { imports: [DfDrawer] },
    add: { imports: [MockDfDrawer] }
  });
}

function provideMockTopNav() {
  return { provide: DfTopNav, useValue: { mainNavAppliedStyle: signal<'basic' | 'mirror'>('basic') } };
}

describe('DfTopNavQuickActions', () => {
  let fixture: ComponentFixture<DfTopNavQuickActions>;
  let isLgSpy: MockInstance;
  let isMdSpy: MockInstance;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockTopNav()]
    });
    overrideDrawer();
    fixture = TestBed.createComponent(DfTopNavQuickActions);
    isLgSpy = vi.spyOn(fixture.componentInstance as any, 'isLg').mockReturnValue(true);
    isMdSpy = vi.spyOn(fixture.componentInstance as any, 'isMd').mockReturnValue(true);
  });

  test('should create', async () => {
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  test('should keep the mobile toggle in the DOM on large screens', async () => {
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-topnav-quick-actions-mobile > button')).toBeTruthy();
  });

  test('should show toggle button on smaller screens', async () => {
    isLgSpy.mockReturnValue(false);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('button')).toBeTruthy();
  });

  test('toggle button should show ellipsis icon when menu is collapsed', async () => {
    isLgSpy.mockReturnValue(false);
    await fixture.whenStable();
    const icon = fixture.nativeElement.querySelector('button[aria-label="Toggle quick actions menu"] > svg');
    expect(icon.getAttribute('data-icon')).toBe('ellipsis-vertical');
    expect(icon.getAttribute('data-icon')).not.toBe('xmark');
  });

  test('toggle button should show xmark icon when menu is expanded', async () => {
    isLgSpy.mockReturnValue(false);
    (fixture.componentInstance as any).menuExpanded.set(true);
    await fixture.whenStable();
    const icon = fixture.nativeElement.querySelector('button[aria-label="Toggle quick actions menu"] > svg');
    expect(icon.getAttribute('data-icon')).toBe('xmark');
    expect(icon.getAttribute('data-icon')).not.toBe('ellipsis-vertical');
  });

  test('clicking toggle button should toggle menuExpanded', async () => {
    isLgSpy.mockReturnValue(false);
    await fixture.whenStable();
    const instance = fixture.componentInstance as any;
    expect(instance.menuExpanded()).toBe(false);

    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(instance.menuExpanded()).toBe(true);

    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(instance.menuExpanded()).toBe(false);
  });

  test('toggle button should have correct aria-label', async () => {
    isLgSpy.mockReturnValue(false);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-label')).toBe('Toggle quick actions menu');
  });

  test('effect should reset menuExpanded and selectedQuickAction on initial large screen', async () => {
    const instance = fixture.componentInstance as any;
    instance.menuExpanded.set(true);
    instance.selectedQuickAction.set({});
    await fixture.whenStable();
    expect(instance.menuExpanded()).toBe(false);
    expect(instance.selectedQuickAction()).toBeUndefined();
  });

  test('drawerContainer should return document.body when not md', async () => {
    isMdSpy.mockReturnValue(false);
    await fixture.whenStable();
    expect((fixture.componentInstance as any).drawerContainer()).toBe(document.body);
  });

  test('drawerContainer should return document.body when md without appContainer', async () => {
    await fixture.whenStable();
    expect((fixture.componentInstance as any).drawerContainer()).toBe(document.body);
  });
});

describe('DfTopNavQuickActions with DfAppContainer', () => {
  let fixture: ComponentFixture<DfTopNavQuickActions>;
  let isMdSpy: MockInstance;
  const mockContainerEl = document.createElement('div');
  const mockAppContainer = {
    drawerContainerActions: signal({ nativeElement: mockContainerEl })
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockTopNav(), { provide: DfAppContainer, useValue: mockAppContainer }]
    });
    overrideDrawer();
    fixture = TestBed.createComponent(DfTopNavQuickActions);
    vi.spyOn(fixture.componentInstance as any, 'isLg').mockReturnValue(false);
    isMdSpy = vi.spyOn(fixture.componentInstance as any, 'isMd').mockReturnValue(true);
  });

  test('drawerContainer should use appContainer drawerContainerActions on md', async () => {
    await fixture.whenStable();
    expect((fixture.componentInstance as any).drawerContainer()).toBe(mockContainerEl);
  });

  test('drawerContainer should prefer tabletDrawerContainer input over appContainer on md', async () => {
    const customContainer = document.createElement('div');
    fixture.componentRef.setInput('tabletDrawerContainer', customContainer);
    await fixture.whenStable();
    expect((fixture.componentInstance as any).drawerContainer()).toBe(customContainer);
  });

  test('drawerContainer should return document.body when not md even with appContainer', async () => {
    isMdSpy.mockReturnValue(false);
    await fixture.whenStable();
    expect((fixture.componentInstance as any).drawerContainer()).toBe(document.body);
  });
});

describe('DfTopNavQuickActions with action buttons', () => {
  @Component({
    template: `
      <df-topnav-quick-actions [reversedVertical]="reversedVertical">
        <df-topnav-quick-action-button label="Action 1" icon="fa-bell" />
        <df-topnav-quick-action-button label="Action 2" icon="fa-cog">
          <ng-template dfTopNavQuickActionButtonContent>
            <div class="action-2-content">Content for Action 2</div>
          </ng-template>
        </df-topnav-quick-action-button>
      </df-topnav-quick-actions>
    `,
    imports: [DfTopNavQuickActions, DfTopNavQuickActionButton, DfTopNavQuickActionButtonContent]
  })
  class HostComponent {
    readonly quickActions = viewChild.required(DfTopNavQuickActions);
    reversedVertical = true;
  }

  let fixture: ComponentFixture<HostComponent>;
  let component: HostComponent;
  let isLgSpy: MockInstance;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockTopNav()]
    });
    overrideDrawer();
    fixture = TestBed.createComponent(HostComponent);
    component = fixture.componentInstance;
    isLgSpy = vi.spyOn(component.quickActions() as any, 'isLg').mockReturnValue(false);
    vi.spyOn(component.quickActions() as any, 'isMd').mockReturnValue(false);
  });

  test('should show action buttons in drawer on small screen', async () => {
    await fixture.whenStable();
    const drawerButtons = fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button');
    expect(drawerButtons.length).toBe(2);
  });

  test('should reverse action buttons in drawer when reversedVertical is true', async () => {
    await fixture.whenStable();
    const drawerButtons = fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button');
    expect(drawerButtons[0].textContent).toContain('Action 2');
    expect(drawerButtons[1].textContent).toContain('Action 1');
  });

  test('should not reverse action buttons when reversedVertical is false', async () => {
    component.reversedVertical = false;
    await fixture.whenStable();
    const drawerButtons = fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button');
    expect(drawerButtons[0].textContent).toContain('Action 1');
    expect(drawerButtons[1].textContent).toContain('Action 2');
  });

  test('should not reverse action buttons on large screen', async () => {
    isLgSpy.mockReturnValue(true);
    await fixture.whenStable();
    const quickActions = component.quickActions() as any;
    const labels = quickActions.actionElements().map((btn: DfTopNavQuickActionButton) => btn.label());
    expect(labels).toEqual(['Action 1', 'Action 2']);
  });

  test('should show chevron icon only for action buttons with content', async () => {
    await fixture.whenStable();
    const drawerButtons = fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button');
    // Action 2 (first when reversed) has content, so it should have a chevron
    expect(drawerButtons[0].querySelector('[data-icon="chevron-right"]')).toBeTruthy();
    // Action 1 (second when reversed) has no content, so no chevron
    expect(drawerButtons[1].querySelector('[data-icon="chevron-right"]')).toBeNull();
  });

  test('clicking action button with content should show selected quick action', async () => {
    await fixture.whenStable();
    // Click Action 2 (first when reversed, has content)
    fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button')[0].click();
    await fixture.whenStable();

    // Should show back button with label
    const backButton = fixture.nativeElement.querySelector('.df-topnav-drawer-button');
    expect(backButton).toBeTruthy();
    expect(backButton.textContent).toContain('Action 2');
    expect(backButton.querySelector('[data-icon="arrow-left"]')).toBeTruthy();

    // Should show divider and content
    expect(fixture.nativeElement.querySelector('.df-topnav-drawer-divider')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.action-2-content')).toBeTruthy();
  });

  test('clicking back button should return to action buttons list', async () => {
    await fixture.whenStable();
    // Select Action 2
    fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button')[0].click();
    await fixture.whenStable();

    // Click back
    fixture.nativeElement.querySelector('.df-topnav-drawer-button').click();
    await fixture.whenStable();

    // Should show all action buttons again
    const drawerButtons = fixture.nativeElement.querySelectorAll('.df-topnav-drawer-button');
    expect(drawerButtons.length).toBe(2);
    expect(fixture.nativeElement.querySelector('.action-2-content')).toBeNull();
  });

  test('clickQuickAction should close drawer and emit act for action without content', async () => {
    await fixture.whenStable();
    const quickActions = component.quickActions() as any;
    const mockClose = vi.fn();
    vi.spyOn(quickActions, 'drawer').mockReturnValue({ close: mockClose });

    const action1 = quickActions
      ._actionElements()
      .find((btn: DfTopNavQuickActionButton) => btn.label() === 'Action 1')!;
    const actSpy = vi.spyOn(action1.act, 'emit');

    await quickActions.clickQuickAction(action1);

    expect(mockClose).toHaveBeenCalled();
    expect(actSpy).toHaveBeenCalled();
  });

  test('should keep action buttons in the desktop container on large screens', async () => {
    isLgSpy.mockReturnValue(true);
    await fixture.whenStable();
    expect(
      fixture.nativeElement.querySelectorAll('.df-topnav-quick-actions-desktop df-topnav-quick-action-button').length
    ).toBe(2);
  });
});
