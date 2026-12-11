import { clearTranslations, loadTranslations } from '@angular/localize';
import { Component } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, NavigationStart, provideRouter, Router } from '@angular/router';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DfPaginationRouted as DfPaginationRoutedInstance } from './pagination.routed';

let DfPaginationRouted: typeof import('./pagination.routed').DfPaginationRouted;
let provideDfPaginationConfig: typeof import('./pagination.config').provideDfPaginationConfig;

@Component({ template: '' })
class RouteComponent {}

const pageRoute = (page: number) => ({
  url: ['/results'],
  queryParams: { page }
});

const createPagination = async (
  inputs: Record<string, unknown> = {}
): Promise<ComponentFixture<DfPaginationRoutedInstance>> => {
  const fixture = TestBed.createComponent(DfPaginationRouted);
  fixture.componentRef.setInput('aria-label', 'Result pages');
  fixture.componentRef.setInput('collectionSize', 50);
  fixture.componentRef.setInput('pageRoute', pageRoute);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  await fixture.whenStable();
  return fixture;
};

const getPageLink = (fixture: ComponentFixture<DfPaginationRoutedInstance>, page: number) =>
  Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.df-pagination-link')).find(
    (link) => link.textContent?.trim() === page.toString()
  )!;

describe('DfPaginationRouted', () => {
  beforeAll(async () => {
    loadTranslations({
      'df.pagination.ariaFirstLabel': 'Aller à la première page',
      'df.pagination.ariaPreviousLabel': 'Aller à la page précédente',
      'df.pagination.ariaNextLabel': 'Aller à la page suivante',
      'df.pagination.ariaLastLabel': 'Aller à la dernière page',
      'df.pagination.ariaPageLabel': 'Aller à la page {$PH} sur {$PH_1}',
      'df.pagination.ariaLiveLabel': 'La page actuelle est {$PH} sur {$PH_1}'
    });
    ({ DfPaginationRouted } = await import('./pagination.routed'));
    ({ provideDfPaginationConfig } = await import('./pagination.config'));
  });

  afterAll(() => {
    clearTranslations();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'results', component: RouteComponent },
          { path: 'results/:page', component: RouteComponent },
          { path: 'other', component: RouteComponent }
        ])
      ]
    });
  });

  it('uses Angular i18n translations for its default accessible labels', async () => {
    await TestBed.inject(Router).navigateByUrl('/results?page=2');
    const fixture = await createPagination({ boundaryLinks: true });
    const element = fixture.nativeElement as HTMLElement;

    expect(element.getAttribute('aria-label')).toBe('Result pages');
    expect(element.querySelector('.df-pagination-first')?.getAttribute('aria-label')).toBe('Aller à la première page');
    expect(element.querySelector('.df-pagination-previous')?.getAttribute('aria-label')).toBe(
      'Aller à la page précédente'
    );
    expect(element.querySelector('.df-pagination-next')?.getAttribute('aria-label')).toBe('Aller à la page suivante');
    expect(element.querySelector('.df-pagination-last')?.getAttribute('aria-label')).toBe('Aller à la dernière page');
    expect(element.querySelector('.df-pagination-link.df-active')?.getAttribute('aria-label')).toBe(
      'Aller à la page 2 sur 5'
    );
    expect(element.querySelector('.df-pagination-announcer')?.textContent).toBe('La page actuelle est 2 sur 5');
  });

  it('applies provideDfPaginationConfig and lets component inputs take precedence', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideDfPaginationConfig({
          ariaFirstLabel: 'Prima pagina',
          ariaPreviousLabel: 'Pagina precedente',
          ariaNextLabel: 'Pagina successiva',
          ariaLastLabel: 'Ultima pagina',
          ariaPageLabel: (page, pageCount) => `Pagina ${page} di ${pageCount}`,
          ariaLiveLabel: (page, pageCount) => `Pagina corrente ${page} di ${pageCount}`
        })
      ]
    });

    const fixture = await createPagination({
      boundaryLinks: true,
      ariaNextLabel: 'Nächste Seite',
      ariaPageLabel: (page: number, pageCount: number) => `Seite ${page} von ${pageCount}`
    });
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.df-pagination-first')?.getAttribute('aria-label')).toBe('Prima pagina');
    expect(element.querySelector('.df-pagination-previous')?.getAttribute('aria-label')).toBe('Pagina precedente');
    expect(element.querySelector('.df-pagination-next')?.getAttribute('aria-label')).toBe('Nächste Seite');
    expect(element.querySelector('.df-pagination-last')?.getAttribute('aria-label')).toBe('Ultima pagina');
    expect(element.querySelector('.df-pagination-link')?.getAttribute('aria-label')).toBe('Seite 1 von 5');
    expect(element.querySelector('.df-pagination-announcer')?.textContent).toBe('Pagina corrente 1 di 5');
  });

  it('renders page, direction, and boundary links with the expected navigation metadata', async () => {
    await TestBed.inject(Router).navigateByUrl('/results?page=2');
    const fixture = await createPagination({ boundaryLinks: true });
    const element = fixture.nativeElement as HTMLElement;

    expect(element.getAttribute('role')).toBe('navigation');
    expect(element.getAttribute('aria-label')).toBe('Result pages');
    expect(element.querySelector('.df-pagination-first')?.getAttribute('href')).toBe('/results?page=1');
    expect(element.querySelector('.df-pagination-previous')?.getAttribute('href')).toBe('/results?page=1');
    expect(element.querySelector('.df-pagination-next')?.getAttribute('href')).toBe('/results?page=3');
    expect(element.querySelector('.df-pagination-last')?.getAttribute('href')).toBe('/results?page=5');

    expect(getPageLink(fixture, 1).getAttribute('rel')).toBe('prev');
    expect(getPageLink(fixture, 2).getAttribute('aria-current')).toBe('page');
    expect(getPageLink(fixture, 2).classList).toContain('df-active');
    expect(getPageLink(fixture, 3).getAttribute('rel')).toBe('next');
    expect(getPageLink(fixture, 4).getAttribute('rel')).toBeNull();
  });

  it('emits pageChange after navigation starts and before it ends when a page link is clicked', async () => {
    const fixture = await createPagination();
    const router = TestBed.inject(Router);
    const events: string[] = [];
    const pageChange = vi.fn(() => events.push('pageChange'));
    fixture.componentInstance.pageChange.subscribe(pageChange);
    const subscription = router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        events.push('NavigationStart');
      } else if (event instanceof NavigationEnd) {
        events.push('NavigationEnd');
      }
    });

    getPageLink(fixture, 4).click();
    await fixture.whenStable();
    subscription.unsubscribe();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(router.url).toBe('/results?page=4');
    expect(getPageLink(fixture, 4).getAttribute('aria-current')).toBe('page');
    expect(events).toEqual(['NavigationStart', 'pageChange', 'NavigationEnd']);
  });

  it('updates the page when navigating to the same path with different query parameters', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=2&filter=active');
    const fixture = await createPagination();
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);

    expect(getPageLink(fixture, 2).getAttribute('aria-current')).toBe('page');

    await router.navigateByUrl('/results?page=4&filter=active');
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(getPageLink(fixture, 4).getAttribute('aria-current')).toBe('page');
  });

  it.each(['ignore', 'reload'] as const)(
    'does not recompute the page for identical query parameters with onSameUrlNavigation=%s',
    async (onSameUrlNavigation) => {
      const router = TestBed.inject(Router);
      const url = '/results?page=2&filter=active';
      await router.navigateByUrl(url);
      const fixture = await createPagination();
      const select = vi.spyOn(fixture.componentInstance['api'], 'select');
      const pageChange = vi.fn();
      fixture.componentInstance.pageChange.subscribe(pageChange);

      expect(getPageLink(fixture, 2).getAttribute('aria-current')).toBe('page');

      const navigated = await router.navigateByUrl(url, { onSameUrlNavigation });
      await fixture.whenStable();

      expect(navigated).toBe(onSameUrlNavigation === 'reload');
      expect(select).not.toHaveBeenCalled();
      expect(pageChange).not.toHaveBeenCalled();
      expect(getPageLink(fixture, 2).getAttribute('aria-current')).toBe('page');
    }
  );

  it('merges existing query parameters into every generated link', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=2&filter=active');

    const fixture = await createPagination();

    expect(getPageLink(fixture, 2).getAttribute('aria-current')).toBe('page');
    expect(getPageLink(fixture, 3).getAttribute('href')).toBe('/results?page=3&filter=active');
    expect(fixture.nativeElement.querySelector('.df-pagination-next')?.getAttribute('href')).toBe(
      '/results?page=3&filter=active'
    );
  });

  it.each([
    {
      description: 'router commands',
      route: pageRoute,
      url: '/results?page=4'
    },
    {
      description: 'string URLs',
      route: (page: number) => ({ url: `/results/${page}` }),
      url: '/results/4'
    }
  ])('selects the page matching the current URL when pageRoute returns $description', async ({ route, url }) => {
    const fixture = await createPagination({ pageRoute: route });
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);
    const router = TestBed.inject(Router);

    await router.navigateByUrl(url);
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(getPageLink(fixture, 4).getAttribute('aria-current')).toBe('page');
  });

  it('keeps the selected page when the current URL does not match a page route', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=3');
    const fixture = await createPagination();
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);

    await router.navigateByUrl('/other');
    await fixture.whenStable();

    expect(getPageLink(fixture, 3).getAttribute('aria-current')).toBe('page');
    expect(pageChange).not.toHaveBeenCalled();
  });

  it('prevents disabled links from changing the page or navigating', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=2');
    const fixture = await createPagination({ disabled: true });
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);
    const pageLink = getPageLink(fixture, 4);

    expect(fixture.nativeElement.getAttribute('aria-disabled')).toBe('true');
    expect(pageLink.getAttribute('aria-disabled')).toBe('true');
    expect(pageLink.getAttribute('tabindex')).toBe('-1');

    pageLink.click();
    await fixture.whenStable();

    expect(getPageLink(fixture, 2).getAttribute('aria-current')).toBe('page');
    expect(pageChange).not.toHaveBeenCalled();
    expect(router.url).toBe('/results?page=2');
  });
});
