import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfIconComponent } from './df-icon.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

async function renderIcon(props: Record<string, unknown>, componentId = 'icon1') {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfIconComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', componentId);
  fixture.componentRef.setInput('props', props);
  await fixture.whenStable();
  return fixture;
}

// Renders an Icon on a real surface and returns the service and the surface fixture.
async function renderSurface(surfaceId: string, icon: Record<string, unknown>) {
  TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
  const service = TestBed.inject(A2uiRendererService);
  service.processMessages([
    { version: '1.0', createSurface: { surfaceId, catalogId: CATALOG_ID } },
    {
      version: '1.0',
      updateComponents: { surfaceId, components: [{ component: 'Icon', id: 'root', name: 'home', ...icon }] }
    }
  ] as never);
  const fixture = TestBed.createComponent(SurfaceComponent);
  fixture.componentRef.setInput('surfaceId', surfaceId);
  await fixture.whenStable();
  return { service, fixture };
}

describe('DfIconComponent', () => {
  it('renders a df-icon with mapped Font Awesome class for standard icon name', async () => {
    const fixture = await renderIcon({ name: boundProperty('search') });

    const iconEl = fixture.debugElement.query(By.css('df-icon'));
    expect(iconEl).toBeTruthy();
    // DF's df-icon host carries the base `df-icon` class; our renderer layers the mapped
    // Font Awesome classes on via [class]. Assert both the DF contract and the mapping.
    expect(iconEl.nativeElement.classList.contains('df-icon')).toBe(true);
    expect(iconEl.nativeElement.className).toContain('fa-magnifying-glass');
  });

  it('uses the light style by default and the solid style for names that mean an active state', async () => {
    const light = (await renderIcon({ name: boundProperty('home') }, 'icon-light')).debugElement.query(
      By.css('df-icon')
    );
    expect(light.nativeElement.classList.contains('fa-light')).toBe(true);
    expect(light.nativeElement.classList.contains('fa-solid')).toBe(false);

    TestBed.resetTestingModule();
    const unmapped = (await renderIcon({ name: boundProperty('rocket') }, 'icon-unmapped')).debugElement.query(
      By.css('df-icon')
    );
    expect(unmapped.nativeElement.className).toContain('fa-light fa-rocket');

    TestBed.resetTestingModule();
    const solid = (await renderIcon({ name: boundProperty('favorite') }, 'icon-solid')).debugElement.query(
      By.css('df-icon')
    );
    expect(solid.nativeElement.classList.contains('fa-solid')).toBe(true);
  });

  it('marks a decorative icon aria-hidden with no role when no accessibility label is given', async () => {
    const fixture = await renderIcon({ name: boundProperty('home') }, 'icon-a11y-off');

    const iconEl = fixture.debugElement.query(By.css('df-icon'));
    expect(iconEl.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(iconEl.nativeElement.getAttribute('role')).toBeNull();
    expect(iconEl.nativeElement.getAttribute('aria-label')).toBeNull();
  });

  it('exposes an accessible icon as role="img" with the host label and drops aria-hidden', async () => {
    const { fixture } = await renderSurface('icon_a11y', { '@accessibility': { label: 'Home' } });

    const iconEl = (fixture.nativeElement as HTMLElement).querySelector('df-icon')!;
    expect(iconEl.getAttribute('role')).toBe('img');
    expect(iconEl.getAttribute('aria-label')).toBe('Home');
    expect(iconEl.getAttribute('aria-hidden')).toBeNull();
  });

  it('keeps an icon with only an @accessibility description aria-hidden, without role img', async () => {
    const { fixture } = await renderSurface('icon_desc', { '@accessibility': { description: 'Go home' } });

    const iconEl = (fixture.nativeElement as HTMLElement).querySelector('df-icon')!;
    expect(iconEl.getAttribute('role')).toBeNull();
    expect(iconEl.getAttribute('aria-hidden')).toBe('true');
  });

  it('follows later @accessibility updates', async () => {
    const { service, fixture } = await renderSurface('icon_reactive', {});
    const iconEl = (fixture.nativeElement as HTMLElement).querySelector('df-icon')!;
    expect(iconEl.getAttribute('aria-hidden')).toBe('true');

    service.processMessages([
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'icon_reactive',
          components: [{ component: 'Icon', id: 'root', name: 'home', '@accessibility': { label: 'Home' } }]
        }
      }
    ] as never);
    await fixture.whenStable();
    expect(iconEl.getAttribute('role')).toBe('img');
    expect(iconEl.getAttribute('aria-label')).toBe('Home');
    expect(iconEl.getAttribute('aria-hidden')).toBeNull();
  });

  it('renders a custom SVG path when name is an object with svgPath', async () => {
    const svgData = { svgPath: 'M10 10 H 90 V 90 H 10 Z' };
    const fixture = await renderIcon({ name: boundProperty(svgData) }, 'icon2');

    const iconEl = fixture.debugElement.query(By.css('df-icon')).nativeElement as HTMLElement;
    // The DF vector configuration: df-icon renders the svg itself, with the DF svg attributes.
    expect(iconEl.classList.contains('df-icon-svg')).toBe(true);
    const svgEl = iconEl.querySelector('svg');
    expect(svgEl?.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svgEl?.getAttribute('fill')).toBe('currentColor');
    expect(svgEl?.getAttribute('aria-hidden')).toBe('true');
    expect(iconEl.querySelector('path')?.getAttribute('d')).toBe('M10 10 H 90 V 90 H 10 Z');
    expect(iconEl.getAttribute('aria-hidden')).toBe('true');
  });

  it('escapes a hostile svgPath instead of injecting markup', async () => {
    const fixture = await renderIcon(
      { name: boundProperty({ svgPath: '"><script>x</script><path d="M0 0' }) },
      'icon3'
    );

    const iconEl = fixture.debugElement.query(By.css('df-icon')).nativeElement as HTMLElement;
    expect(iconEl.querySelectorAll('path').length).toBe(1);
    expect(iconEl.querySelector('script')).toBeNull();
  });
});
