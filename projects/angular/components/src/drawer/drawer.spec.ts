import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DfDrawer,
  DfDrawerBodyTemplate,
  DfDrawerConfiguration,
  DfDrawerFooterTemplate,
  DfDrawerHeaderTemplate,
  DfDrawerPosition,
  DfDrawerTitle
} from './drawer';

@Component({
  template: `
    <df-drawer
      #drawer
      [className]="className()"
      [position]="position()"
      [size]="size()"
      [visible]="visible()"
      [keepInDom]="keepInDom()"
      [configuration]="configuration()"
      [resizable]="resizable()"
      [bodyScroll]="bodyScroll()"
      [backdrop]="backdrop()"
      [focusOnInit]="focusOnInit()"
      (visibleChange)="visible.set($event); onVisibleChange($event)"
    >
      Drawer content
    </df-drawer>
  `,
  imports: [DfDrawer]
})
class DrawerTestComponent {
  readonly drawer = viewChild.required(DfDrawer);
  readonly className = signal('');
  readonly position = signal<DfDrawerPosition>('inline-start');
  readonly size = signal<number | null>(300);
  readonly visible = signal(false);
  readonly keepInDom = signal(false);
  readonly configuration = signal<DfDrawerConfiguration>('overlay');
  readonly resizable = signal(false);
  readonly bodyScroll = signal(false);
  readonly backdrop = signal(true);
  readonly focusOnInit = signal(true);
  onVisibleChange = vi.fn();
}

@Component({
  template: `<df-drawer #drawer keepInDom configuration="inline" resizable>Drawer content</df-drawer>`,
  imports: [DfDrawer]
})
class DrawerBooleanAttributesComponent {
  readonly drawer = viewChild.required(DfDrawer);
}

@Component({
  template: `
    <df-drawer #drawer [keepInDom]="true" [visible]="true">
      <ng-template dfDrawerHeader>
        <span>Header section</span>
      </ng-template>
      Default body content
      <ng-template dfDrawerFooter>
        <span>Footer section</span>
      </ng-template>
    </df-drawer>
  `,
  imports: [DfDrawer, DfDrawerFooterTemplate, DfDrawerHeaderTemplate]
})
class DrawerTemplatesDefaultBodyComponent {}

@Component({
  template: `
    <df-drawer #drawer [keepInDom]="true" [visible]="true">
      <ng-template dfDrawerHeader>
        <span>Header section</span>
      </ng-template>
      Default body content
      <ng-template dfDrawerBody>
        <span>Template body content</span>
      </ng-template>
      <ng-template dfDrawerFooter>
        <span>Footer section</span>
      </ng-template>
    </df-drawer>
  `,
  imports: [DfDrawer, DfDrawerBodyTemplate, DfDrawerFooterTemplate, DfDrawerHeaderTemplate]
})
class DrawerTemplatesBodyOverrideComponent {}

@Component({
  template: `
    <df-drawer
      #drawer
      [keepInDom]="true"
      [visible]="true"
      [aria-labelledby]="labelledBy()"
      [aria-describedby]="describedBy()"
    >
      <ng-template dfDrawerHeader>
        <h2 dfDrawerTitle>Title</h2>
      </ng-template>
      Drawer content
    </df-drawer>
  `,
  imports: [DfDrawer, DfDrawerHeaderTemplate, DfDrawerTitle]
})
class DrawerAccessibleNameComponent {
  readonly labelledBy = signal<string | undefined>(undefined);
  readonly describedBy = signal<string | undefined>(undefined);
}

@Component({
  template: `
    <df-drawer #drawer [keepInDom]="true" [visible]="true">
      <ng-template dfDrawerHeader>
        <h2 dfDrawerTitle id="my-title">Title</h2>
      </ng-template>
      Drawer content
    </df-drawer>
  `,
  imports: [DfDrawer, DfDrawerHeaderTemplate, DfDrawerTitle]
})
class DrawerExplicitTitleIdComponent {}

@Component({
  template: `
    <df-drawer position="block-end" [size]="300" [visible]="true" [animated]="false">
      @for (line of lines; track line) {
        <p>Long content line {{ line }}</p>
      }
    </df-drawer>
  `,
  imports: [DfDrawer]
})
class DrawerScrollPlainContentComponent {
  readonly lines = Array.from({ length: 50 }, (_, i) => i + 1);
}

@Component({
  template: `
    <df-drawer position="block-end" [size]="300" [visible]="true" [animated]="false">
      <ng-template dfDrawerHeader>
        <span>Header section</span>
      </ng-template>
      @for (line of lines(); track line) {
        <p>Long content line {{ line }}</p>
      }
      <ng-template dfDrawerFooter>
        <span>Footer section</span>
      </ng-template>
    </df-drawer>
  `,
  imports: [DfDrawer, DfDrawerFooterTemplate, DfDrawerHeaderTemplate]
})
class DrawerScrollSectionsComponent {
  readonly lines = signal(Array.from({ length: 50 }, (_, i) => i + 1));
}

const getOverlayDrawer = (): HTMLElement | null => document.querySelector('body > .df-drawer');
const getOverlayBackdrop = (): HTMLElement | null => document.querySelector('body > .df-drawer-backdrop');

describe('DfDrawer', () => {
  let fixture: ComponentFixture<DrawerTestComponent>;
  let component: DrawerTestComponent;

  beforeEach(async () => {
    fixture = TestBed.createComponent(DrawerTestComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('has expected default input values', () => {
    const drawer = component.drawer();
    expect(drawer.className()).toBe('');
    expect(drawer.position()).toBe('inline-start');
    expect(drawer.size()).toBe(300);
    expect(drawer.visible()).toBe(false);
    expect(drawer.keepInDom()).toBe(false);
    expect(drawer.configuration()).toBe('overlay');
    expect(drawer.resizable()).toBe(false);
    expect(drawer.backdrop()).toBe(true);
    expect(drawer.bodyScroll()).toBe(false);
    expect(drawer.focusOnInit()).toBe(true);
    expect(drawer.container()).toBeNull();
  });

  it('supports boolean attribute inputs on component API', async () => {
    const attrsFixture = TestBed.createComponent(DrawerBooleanAttributesComponent);
    await attrsFixture.whenStable();

    const drawer = attrsFixture.componentInstance.drawer();
    const drawerHost = attrsFixture.nativeElement.querySelector('df-drawer') as HTMLElement;

    expect(drawerHost).toBeTruthy();
    expect(drawerHost.getAttribute('configuration')).toBe('inline');
    expect(drawerHost.hasAttribute('resizable')).toBe(true);
    expect(drawer.keepInDom()).toBe(true);
    expect(drawer.configuration()).toBe('inline');
    expect(drawer.resizable()).toBe(true);
  });

  it('applies position, className and size inputs to the rendered drawer', async () => {
    component.keepInDom.set(true);
    component.visible.set(true);
    component.position.set('inline-end');
    component.size.set(420);
    await fixture.whenStable();

    const drawerElement = getOverlayDrawer();
    expect(drawerElement).toBeTruthy();
    expect(drawerElement!.classList).toContain('df-inline-end');
    expect(drawerElement!.style.getPropertyValue('--df-drawer-size')).toBe('420px');
  });

  it('keeps drawer in DOM when keepInDom is true and visible is false', async () => {
    expect(fixture.nativeElement.querySelector('.df-drawer')).toBeNull();

    component.keepInDom.set(true);
    await fixture.whenStable();

    const drawerElement = getOverlayDrawer();
    expect(drawerElement).toBeTruthy();
    expect(drawerElement!.classList).toContain('df-collapse-hide');
  });

  it('removes drawer from DOM when keepInDom is false and visible is false', async () => {
    component.keepInDom.set(false);
    await fixture.whenStable();

    await expect(component.drawer().open(false)).resolves.toBeUndefined();
    await fixture.whenStable();

    expect(getOverlayDrawer()).toBeTruthy();

    await expect(component.drawer().close(false)).resolves.toBeUndefined();
    await fixture.whenStable();

    expect(getOverlayDrawer()).toBeNull();
  });

  it('renders splitter only when resizable is true', async () => {
    component.keepInDom.set(true);
    component.visible.set(true);
    await fixture.whenStable();

    expect(getOverlayDrawer()?.querySelector('.df-drawer-splitter')).toBeNull();

    component.resizable.set(true);
    await fixture.whenStable();

    expect(getOverlayDrawer()?.querySelector('.df-drawer-splitter')).toBeTruthy();
  });

  it('shows and hides backdrop based on backdrop input', async () => {
    component.keepInDom.set(true);
    component.visible.set(true);
    await fixture.whenStable();

    expect(getOverlayBackdrop()).toBeTruthy();

    component.backdrop.set(false);
    await fixture.whenStable();

    expect(getOverlayBackdrop()).toBeNull();

    component.backdrop.set(true);
    await fixture.whenStable();

    expect(getOverlayBackdrop()).toBeTruthy();
  });

  it('opens and closes through DfDrawer API and emits visibleChange', async () => {
    component.keepInDom.set(true);
    await fixture.whenStable();

    await expect(component.drawer().open(false)).resolves.toBeUndefined();
    await fixture.whenStable();

    expect(component.visible()).toBe(true);
    expect(component.onVisibleChange).toHaveBeenCalledWith(true);
    expect(getOverlayDrawer()?.classList).toContain('df-collapse-show');

    await expect(component.drawer().close(false)).resolves.toBeUndefined();
    await fixture.whenStable();

    expect(component.visible()).toBe(false);
    expect(component.onVisibleChange).toHaveBeenCalledWith(false);
    expect(getOverlayDrawer()?.classList).toContain('df-collapse-hide');
  });

  it('renders header and footer templates and uses projected content as default body', async () => {
    const templatesFixture = TestBed.createComponent(DrawerTemplatesDefaultBodyComponent);
    await templatesFixture.whenStable();

    const drawer = getOverlayDrawer();
    expect(drawer?.querySelector('.df-drawer-header')?.textContent).toContain('Header section');
    expect(drawer?.querySelector('.df-drawer-body')?.textContent).toContain('Default body content');
    expect(drawer?.querySelector('.df-drawer-footer')?.textContent).toContain('Footer section');
  });

  it('renders body template when provided instead of projected default body content', async () => {
    const templatesFixture = TestBed.createComponent(DrawerTemplatesBodyOverrideComponent);
    await templatesFixture.whenStable();

    const bodyContent = getOverlayDrawer()?.querySelector('.df-drawer-body')?.textContent ?? '';
    expect(bodyContent).toContain('Template body content');
    expect(bodyContent).not.toContain('Default body content');
  });

  it('has correct accessibility attributes in overlay mode (default)', async () => {
    component.keepInDom.set(true);
    await fixture.whenStable();

    const drawerElement = getOverlayDrawer()!;
    expect(drawerElement.getAttribute('role')).toBe('dialog');
    expect(drawerElement.getAttribute('aria-modal')).toBe('true');
    expect(drawerElement.getAttribute('tabindex')).toBe('-1');
  });

  it('has correct accessibility attributes in inline mode', async () => {
    component.keepInDom.set(true);
    component.configuration.set('inline');
    await fixture.whenStable();

    const drawerElement = fixture.nativeElement.querySelector('.df-drawer') as HTMLElement;
    expect(drawerElement.getAttribute('role')).toBe('complementary');
    expect(drawerElement.hasAttribute('aria-modal')).toBe(false);
    expect(drawerElement.getAttribute('tabindex')).toBe('-1');
  });

  it('updates accessibility attributes when switching between inline and overlay modes', async () => {
    component.keepInDom.set(true);
    await fixture.whenStable();

    const drawerElement = getOverlayDrawer()!;
    expect(drawerElement.getAttribute('role')).toBe('dialog');
    expect(drawerElement.getAttribute('aria-modal')).toBe('true');

    component.configuration.set('inline');
    await fixture.whenStable();

    expect(drawerElement.getAttribute('role')).toBe('complementary');
    expect(drawerElement.hasAttribute('aria-modal')).toBe(false);

    component.configuration.set('overlay');
    await fixture.whenStable();

    expect(drawerElement.getAttribute('role')).toBe('dialog');
    expect(drawerElement.getAttribute('aria-modal')).toBe('true');
  });

  it('names the drawer after the dfDrawerTitle element id', async () => {
    const titleFixture = TestBed.createComponent(DrawerAccessibleNameComponent);
    await titleFixture.whenStable();

    const drawerElement = getOverlayDrawer()!;
    const titleId = drawerElement.querySelector('h2')!.id;
    expect(titleId).not.toBe('');
    expect(drawerElement.getAttribute('aria-labelledby')).toBe(titleId);
  });

  it('uses the explicit id set on the dfDrawerTitle element', async () => {
    const titleFixture = TestBed.createComponent(DrawerExplicitTitleIdComponent);
    await titleFixture.whenStable();

    expect(getOverlayDrawer()!.getAttribute('aria-labelledby')).toBe('my-title');
  });

  it('gives precedence to the aria-labelledby input and falls back to the title id', async () => {
    const titleFixture = TestBed.createComponent(DrawerAccessibleNameComponent);
    await titleFixture.whenStable();

    const drawerElement = getOverlayDrawer()!;
    const titleId = drawerElement.querySelector('h2')!.id;

    titleFixture.componentInstance.labelledBy.set('custom-label');
    await titleFixture.whenStable();
    expect(drawerElement.getAttribute('aria-labelledby')).toBe('custom-label');

    titleFixture.componentInstance.labelledBy.set('other-label');
    await titleFixture.whenStable();
    expect(drawerElement.getAttribute('aria-labelledby')).toBe('other-label');

    titleFixture.componentInstance.labelledBy.set(undefined);
    await titleFixture.whenStable();
    expect(drawerElement.getAttribute('aria-labelledby')).toBe(titleId);
  });

  it('applies aria-describedby and omits both attributes when nothing is set', async () => {
    const titleFixture = TestBed.createComponent(DrawerAccessibleNameComponent);
    titleFixture.componentInstance.describedBy.set('desc');
    await titleFixture.whenStable();

    expect(getOverlayDrawer()!.getAttribute('aria-describedby')).toBe('desc');

    titleFixture.destroy();
    const plainFixture = TestBed.createComponent(DrawerTemplatesDefaultBodyComponent);
    await plainFixture.whenStable();

    const drawerElement = getOverlayDrawer()!;
    expect(drawerElement.hasAttribute('aria-labelledby')).toBe(false);
    expect(drawerElement.hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('DfDrawer scrolling', () => {
  const getPart = (selector: string): HTMLElement => getOverlayDrawer()!.querySelector(selector) as HTMLElement;

  it('scrolls the container when projected content without section templates overflows', async () => {
    const scrollFixture = TestBed.createComponent(DrawerScrollPlainContentComponent);
    await scrollFixture.whenStable();

    const container = getPart('.df-drawer-container');
    expect(getOverlayDrawer()!.querySelector('.df-drawer-body')).toBeNull();
    expect(getComputedStyle(container).overflowY).toBe('auto');
    expect(container.scrollHeight).toBeGreaterThan(container.clientHeight);

    container.scrollTop = 100;
    expect(container.scrollTop).toBe(100);
  });

  it('scrolls only the body and keeps header and footer in place when content overflows', async () => {
    const scrollFixture = TestBed.createComponent(DrawerScrollSectionsComponent);
    await scrollFixture.whenStable();

    const container = getPart('.df-drawer-container');
    const header = getPart('.df-drawer-header');
    const body = getPart('.df-drawer-body');
    const footer = getPart('.df-drawer-footer');

    expect(container.scrollHeight).toBe(container.clientHeight);
    expect(getComputedStyle(body).overflowY).toBe('auto');
    expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);

    const headerRect = header.getBoundingClientRect();
    const footerRect = footer.getBoundingClientRect();
    expect(footerRect.bottom).toBeCloseTo(container.getBoundingClientRect().bottom, 0);

    body.scrollTop = 100;
    expect(body.scrollTop).toBe(100);
    expect(container.scrollTop).toBe(0);
    expect(header.getBoundingClientRect()).toEqual(headerRect);
    expect(footer.getBoundingClientRect()).toEqual(footerRect);
  });

  it('does not scroll and keeps the footer at the bottom when content is short', async () => {
    const scrollFixture = TestBed.createComponent(DrawerScrollSectionsComponent);
    scrollFixture.componentInstance.lines.set([1]);
    await scrollFixture.whenStable();

    const container = getPart('.df-drawer-container');
    const body = getPart('.df-drawer-body');
    const footer = getPart('.df-drawer-footer');

    expect(container.scrollHeight).toBe(container.clientHeight);
    expect(body.scrollHeight).toBe(body.clientHeight);
    expect(footer.getBoundingClientRect().bottom).toBeCloseTo(container.getBoundingClientRect().bottom, 0);
  });
});
