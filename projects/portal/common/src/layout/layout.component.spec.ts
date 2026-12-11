import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, test } from 'vitest';
import { EDIT_URL } from '../markdown/edit-page.component';
import { BANNER_IMAGE_RESOLVER } from './layout-config';
import { LayoutComponent } from './layout.component';

@Component({ template: '' })
class DummyPageComponent {}

describe('LayoutComponent status', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: EDIT_URL, useValue: 'https://example.com/edit' },
        { provide: BANNER_IMAGE_RESOLVER, useValue: () => '/assets/banner.svg' },
        provideRouter([
          {
            path: '',
            component: LayoutComponent,
            children: [
              {
                path: 'modal',
                component: DummyPageComponent,
                data: { layout: 'v2', since: 'DF v1.2', accessibility: 'WCAG 2.2 AA' }
              },
              {
                path: 'catalog',
                component: DummyPageComponent,
                data: {
                  layout: 'v2',
                  since: 'DF v1.2',
                  accessibility: false,
                  support: 'Override',
                  specification: '/components/card'
                }
              },
              {
                path: 'deprecated',
                component: DummyPageComponent,
                data: { layout: 'v2', status: 'Deprecated' }
              }
            ]
          }
        ])
      ]
    });
    harness = await RouterTestingHarness.create();
  });

  test('omitted status hides the Status group without removing other metadata or links', async () => {
    await harness.navigateByUrl('/modal');
    await harness.fixture.whenStable();

    const page: HTMLElement = harness.fixture.nativeElement;
    const metadata = page.querySelector('df-portal-common-component-status')!;
    expect(metadata.textContent).not.toContain('Doc available');
    expect(Array.from(metadata.querySelectorAll('.status-label'), (label) => label.textContent?.trim())).toEqual([
      'Since',
      'Accessibility'
    ]);
    expect(metadata.textContent).toContain('DF v1.2');
    expect(metadata.textContent).toContain('WCAG 2.2 AA');
    const links = Array.from(page.querySelectorAll('a'), (link) => ({
      text: link.textContent?.trim(),
      href: link.getAttribute('href')
    }));
    expect(links).toContainEqual({
      text: 'Improve this page',
      href: 'https://example.com/edit/modal.md?plain=1'
    });
    expect(links).toContainEqual({ text: 'Edit this page', href: 'https://example.com/edit/modal.md' });
  });

  test('explicit supported status still displays its badge', async () => {
    await harness.navigateByUrl('/deprecated');
    await harness.fixture.whenStable();

    const page: HTMLElement = harness.fixture.nativeElement;
    const metadata = page.querySelector('df-portal-common-component-status')!;
    expect(Array.from(metadata.querySelectorAll('.status-label'), (label) => label.textContent?.trim())).toContain(
      'Status'
    );
    expect(Array.from(metadata.querySelectorAll('df-badge'), (badge) => badge.textContent?.trim())).toContain(
      'Deprecated'
    );
  });

  test('accessibility false hides the Accessibility group and a support badge is displayed', async () => {
    await harness.navigateByUrl('/catalog');
    await harness.fixture.whenStable();

    const metadata = harness.fixture.nativeElement.querySelector('df-portal-common-component-status')!;
    expect(
      Array.from(metadata.querySelectorAll('.status-label'), (label: Element) => label.textContent?.trim())
    ).toEqual(['Since', 'Support', 'Specification']);
    expect(metadata.textContent).toContain('Override');
    expect(metadata.querySelector('a')?.getAttribute('href')).toBe('/components/card');
    expect(metadata.querySelector('a')?.textContent).toContain('Card');
    expect(metadata.textContent).not.toContain('WCAG');
  });
});
