import { clearTranslations, loadTranslations } from '@angular/localize';
import { Component } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, NavigationStart, provideRouter, Router } from '@angular/router';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DfPaginationRoutedInput as DfPaginationRoutedInputInstance } from './pagination.routed.input';

let DfPaginationRoutedInput: typeof import('./pagination.routed.input').DfPaginationRoutedInput;
let provideDfPaginationConfig: typeof import('./pagination.config').provideDfPaginationConfig;

@Component({ template: '' })
class RouteComponent {}

const pageRoute = (page: number) => ({
  url: ['/results'],
  queryParams: { page }
});

const createPagination = async (
  inputs: Record<string, unknown> = {}
): Promise<ComponentFixture<DfPaginationRoutedInputInstance>> => {
  const fixture = TestBed.createComponent(DfPaginationRoutedInput);
  fixture.componentRef.setInput('aria-label', 'Result pages');
  fixture.componentRef.setInput('collectionSize', 50);
  fixture.componentRef.setInput('pageRoute', pageRoute);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  await fixture.whenStable();
  return fixture;
};

const enterValue = async (fixture: ComponentFixture<DfPaginationRoutedInputInstance>, value: string) => {
  const input = fixture.nativeElement.querySelector('.df-pagination-input') as HTMLInputElement;
  input.value = value;
  input.dispatchEvent(new Event('input'));
  await fixture.whenStable();
  return input;
};

describe('DfPaginationRoutedInput', () => {
  beforeAll(async () => {
    loadTranslations({
      'df.pagination.ariaFirstLabel': 'Aller à la première page',
      'df.pagination.ariaPreviousLabel': 'Aller à la page précédente',
      'df.pagination.ariaNextLabel': 'Aller à la page suivante',
      'df.pagination.ariaLastLabel': 'Aller à la dernière page',
      'df.pagination.ariaLiveLabel': 'La page actuelle est {$PH} sur {$PH_1}',
      'df.pagination.input.prefixLabel': 'Page',
      'df.pagination.input.suffixLabel': 'sur {$PH}'
    });
    ({ DfPaginationRoutedInput } = await import('./pagination.routed.input'));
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

  it('uses Angular i18n translations for its default labels', async () => {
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
    expect(element.querySelector('.df-pagination-input-prefix')?.textContent).toBe('Page');
    expect(element.querySelector('.df-pagination-input')?.getAttribute('aria-label')).toBe('Page');
    expect(element.querySelector('.df-pagination-input-suffix')?.textContent).toBe('sur 5');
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
          ariaLiveLabel: (page, pageCount) => `Pagina corrente ${page} di ${pageCount}`
        })
      ]
    });

    const fixture = await createPagination({
      boundaryLinks: true,
      ariaNextLabel: 'Nächste Seite',
      inputPrefixLabel: 'Seite',
      inputSuffixLabel: (pageCount: number) => `von ${pageCount}`
    });
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.df-pagination-first')?.getAttribute('aria-label')).toBe('Prima pagina');
    expect(element.querySelector('.df-pagination-previous')?.getAttribute('aria-label')).toBe('Pagina precedente');
    expect(element.querySelector('.df-pagination-next')?.getAttribute('aria-label')).toBe('Nächste Seite');
    expect(element.querySelector('.df-pagination-last')?.getAttribute('aria-label')).toBe('Ultima pagina');
    expect(element.querySelector('.df-pagination-input-prefix')?.textContent).toBe('Seite');
    expect(element.querySelector('.df-pagination-input-suffix')?.textContent).toBe('von 5');
    expect(element.querySelector('.df-pagination-announcer')?.textContent).toBe('Pagina corrente 1 di 5');
  });

  it('renders routed direction and boundary links with the expected navigation metadata', async () => {
    await TestBed.inject(Router).navigateByUrl('/results?page=2');
    const fixture = await createPagination({ boundaryLinks: true });
    const element = fixture.nativeElement as HTMLElement;

    expect(element.getAttribute('role')).toBe('navigation');
    expect(element.querySelector('.df-pagination-first')?.getAttribute('href')).toBe('/results?page=1');
    expect(element.querySelector('.df-pagination-previous')?.getAttribute('href')).toBe('/results?page=1');
    expect(element.querySelector('.df-pagination-previous')?.getAttribute('rel')).toBe('prev');
    expect(element.querySelector('.df-pagination-next')?.getAttribute('href')).toBe('/results?page=3');
    expect(element.querySelector('.df-pagination-next')?.getAttribute('rel')).toBe('next');
    expect(element.querySelector('.df-pagination-last')?.getAttribute('href')).toBe('/results?page=5');
  });

  it('updates the page and navigates when a direction link is clicked', async () => {
    const fixture = await createPagination();
    const router = TestBed.inject(Router);
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);

    (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>('.df-pagination-next')!.click();
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(2);
    expect(router.url).toBe('/results?page=2');
    expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '2');
    expect(fixture.nativeElement.querySelector('.df-pagination-announcer')?.textContent).toBe(
      'La page actuelle est 2 sur 5'
    );
  });

  it('commits a typed page and navigates on blur', async () => {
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
    const input = await enterValue(fixture, '4');

    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    subscription.unsubscribe();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(input.value).toBe('4');
    expect(router.url).toBe('/results?page=4');
    expect(events).toEqual(['pageChange', 'NavigationStart', 'NavigationEnd']);
  });

  it('commits a typed page and navigates on Enter', async () => {
    const fixture = await createPagination();
    const router = TestBed.inject(Router);
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);
    const input = await enterValue(fixture, '3');

    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(3);
    expect(input.value).toBe('3');
    expect(router.url).toBe('/results?page=3');
  });

  it.each([
    { typedPage: '0', expectedPage: 1 },
    { typedPage: '99', expectedPage: 5 }
  ])(
    'clamps $typedPage to page $expectedPage and navigates to the effective page',
    async ({ typedPage, expectedPage }) => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/results?page=2');
      const fixture = await createPagination();
      const pageChange = vi.fn();
      fixture.componentInstance.pageChange.subscribe(pageChange);
      const input = await enterValue(fixture, typedPage);

      input.dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(pageChange).toHaveBeenCalledExactlyOnceWith(expectedPage);
      expect(input.value).toBe(expectedPage.toString());
      expect(router.url).toBe(`/results?page=${expectedPage}`);
    }
  );

  it.each([
    { value: 'wrong characters', commit: () => new Event('blur') },
    { value: '', commit: () => new KeyboardEvent('keyup', { key: 'Enter' }) }
  ])(
    'restores the current page without emitting or navigating when "$value" is committed',
    async ({ value, commit }) => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/results?page=2');
      const fixture = await createPagination();
      const pageChange = vi.fn();
      fixture.componentInstance.pageChange.subscribe(pageChange);
      const input = await enterValue(fixture, value);

      input.dispatchEvent(commit());
      await fixture.whenStable();

      expect(pageChange).not.toHaveBeenCalled();
      expect(input.value).toBe('2');
      expect(router.url).toBe('/results?page=2');
    }
  );

  it('updates the page when navigating to the same path with different query parameters', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=2&filter=active');
    const fixture = await createPagination();
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);

    expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '2');

    await router.navigateByUrl('/results?page=4&filter=active');
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '4');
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

      const navigated = await router.navigateByUrl(url, { onSameUrlNavigation });
      await fixture.whenStable();

      expect(navigated).toBe(onSameUrlNavigation === 'reload');
      expect(select).not.toHaveBeenCalled();
      expect(pageChange).not.toHaveBeenCalled();
      expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '2');
    }
  );

  it('merges existing query parameters into generated links and typed navigation', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=2&filter=active');
    const fixture = await createPagination();

    expect(fixture.nativeElement.querySelector('.df-pagination-next')?.getAttribute('href')).toBe(
      '/results?page=3&filter=active'
    );

    const input = await enterValue(fixture, '4');
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(router.url).toBe('/results?page=4&filter=active');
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
    expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '4');
  });

  it('keeps the selected page when the current URL does not match a page route', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=3');
    const fixture = await createPagination();
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);

    await router.navigateByUrl('/other');
    await fixture.whenStable();

    expect(pageChange).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '3');
  });

  it('reactively disables links for readonly without marking the pagination disabled', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/results?page=3');
    const fixture = await createPagination({ boundaryLinks: true, readonly: true });
    const element = fixture.nativeElement as HTMLElement;
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('a'));
    const input = element.querySelector<HTMLInputElement>('.df-pagination-input')!;
    const pageChange = vi.fn();
    fixture.componentInstance.pageChange.subscribe(pageChange);

    expect(links).toHaveLength(4);
    expect(links.every((link) => link.getAttribute('aria-disabled') === 'true')).toBe(true);
    expect(input.readOnly).toBe(true);
    expect(input.disabled).toBe(false);
    expect(element.getAttribute('aria-disabled')).toBeNull();

    element.querySelector<HTMLAnchorElement>('.df-pagination-next')!.click();
    await fixture.whenStable();
    expect(pageChange).not.toHaveBeenCalled();
    expect(router.url).toBe('/results?page=3');

    fixture.componentRef.setInput('readonly', false);
    await fixture.whenStable();
    expect(links.every((link) => link.getAttribute('aria-disabled') === null)).toBe(true);
    expect(input.readOnly).toBe(false);

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    expect(links.every((link) => link.getAttribute('aria-disabled') === 'true')).toBe(true);
    expect(input.disabled).toBe(true);
    expect(element.getAttribute('aria-disabled')).toBe('true');
  });
});
