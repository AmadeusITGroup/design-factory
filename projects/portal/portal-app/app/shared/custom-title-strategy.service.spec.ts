import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter, Router, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { CustomTitleStrategy } from './custom-title-strategy.service';
import { beforeEach, describe, expect, it, vi } from 'vitest';

@Component({ template: '' })
class TestPage {}

describe('CustomTitleStrategy', () => {
  let service: CustomTitleStrategy;
  let title: Title;
  let meta: Meta;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        Title,
        CustomTitleStrategy,
        { provide: TitleStrategy, useExisting: CustomTitleStrategy },
        provideRouter([
          { path: '', component: TestPage },
          {
            path: 'components',
            children: [
              { path: 'overview', component: TestPage, title: 'Components overview' },
              {
                path: 'accordion',
                title: 'Accordion',
                data: { description: 'An expandable section for structuring information.' },
                children: [
                  ...['overview', 'guidelines', 'developer', 'api', 'accessibility', 'examples', 'module', 'basic'].map(
                    (path) => ({ path, component: TestPage })
                  ),
                  {
                    path: 'custom',
                    component: TestPage,
                    data: { description: 'A page-specific description.' }
                  }
                ]
              }
            ]
          },
          {
            path: 'patterns',
            children: [
              {
                path: 'search',
                component: TestPage,
                title: 'Search',
                data: { description: 'Search pattern guidance.' }
              }
            ]
          }
        ])
      ]
    });
    title = TestBed.inject(Title);
    meta = TestBed.inject(Meta);
    router = TestBed.inject(Router);
    service = TestBed.inject(CustomTitleStrategy);
  });

  it(`should return 'Amadeus Design Factory' if no title was found in the routersnapshot`, () => {
    vi.spyOn(service, 'buildTitle').mockReturnValue('');
    vi.spyOn(title, 'setTitle');
    service.updateTitle({} as RouterStateSnapshot);
    expect(title.setTitle).toHaveBeenCalledWith('Amadeus Design Factory');
  });

  it(`should return the title from routersnapshot with a suffix ' | Amadeus Design Factory'`, () => {
    vi.spyOn(service, 'buildTitle').mockReturnValue('Rating');
    vi.spyOn(title, 'setTitle');
    service.updateTitle({} as RouterStateSnapshot);
    expect(title.setTitle).toHaveBeenCalledWith('Rating | Amadeus Design Factory');
  });

  it(`should cache the title and call setTitle only when necessary`, () => {
    const buildTitleSpy = vi.spyOn(service, 'buildTitle');
    buildTitleSpy.mockReturnValue('');
    vi.spyOn(title, 'setTitle');
    service.updateTitle({} as RouterStateSnapshot);
    expect(title.setTitle).toHaveBeenCalledTimes(1);
    service.updateTitle({} as RouterStateSnapshot);
    expect(title.setTitle).toHaveBeenCalledTimes(1);
    buildTitleSpy.mockReturnValue('Rating');
    service.updateTitle({} as RouterStateSnapshot);
    expect(title.setTitle).toHaveBeenCalledTimes(2);
    service.updateTitle({} as RouterStateSnapshot);
    expect(title.setTitle).toHaveBeenCalledTimes(2);
  });

  it('should set the default title and Open Graph title when the initial route has no title', async () => {
    await router.navigateByUrl('/');
    expect(title.getTitle()).toBe('Amadeus Design Factory');
    expect(meta.getTag('property="og:title"')?.content).toBe('Amadeus Design Factory');
  });

  it.each([
    [
      'overview',
      'Overview',
      'Explore the Accordion component, its purpose and common use cases in Amadeus product experiences.'
    ],
    [
      'guidelines',
      'Guidelines',
      'Design guidelines and usage recommendations for the Accordion component in Amadeus product experiences.'
    ],
    [
      'developer',
      'Developer guide',
      'Learn how to use the Accordion component with code examples and developer guidance.'
    ],
    ['api', 'API', 'Explore the Accordion component API, including its configuration and implementation reference.'],
    [
      'accessibility',
      'Accessibility',
      'Accessibility guidance for the Accordion component, including keyboard interaction and assistive technology support.'
    ],
    ['examples', 'Examples', 'Explore Accordion component documentation for examples.'],
    ['module', 'Module', 'Explore Accordion component documentation for module.'],
    ['basic', 'Basic', 'Explore Accordion component documentation for basic.'],
    ['custom', 'Custom', 'A page-specific description.']
  ])('should resolve component metadata for the %s page', async (path, pageTitle, description) => {
    await router.navigateByUrl(`/components/accordion/${path}`);
    const expectedTitle = `Accordion - ${pageTitle} | Amadeus Design Factory`;
    expect(title.getTitle()).toBe(expectedTitle);
    expect(meta.getTag('property="og:title"')?.content).toBe(expectedTitle);
    expect(meta.getTag('name="description"')?.content).toBe(description);
    expect(meta.getTag('property="og:description"')?.content).toBe(description);
  });

  it('should update metadata across component tabs and reset it when leaving the component', async () => {
    await router.navigateByUrl('/components/accordion/api?example=basic#reference');
    await router.navigateByUrl('/components/accordion/accessibility');
    expect(title.getTitle()).toBe('Accordion - Accessibility | Amadeus Design Factory');
    await router.navigateByUrl('/components/overview');
    expect(title.getTitle()).toBe('Components overview | Amadeus Design Factory');
    expect(meta.getTag('name="description"')?.content).not.toContain('Accordion');
    await router.navigateByUrl('/patterns/search');
    expect(meta.getTag('name="description"')?.content).toBe('Search pattern guidance.');
  });
});
