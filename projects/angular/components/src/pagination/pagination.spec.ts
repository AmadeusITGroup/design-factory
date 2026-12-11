import { clearTranslations, loadTranslations } from '@angular/localize';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { DfPagination as DfPaginationInstance } from './pagination';

let DfPagination: typeof import('./pagination').DfPagination;
let provideDfPaginationConfig: typeof import('./pagination.config').provideDfPaginationConfig;

const createPagination = async (
  inputs: Record<string, unknown> = {}
): Promise<ComponentFixture<DfPaginationInstance>> => {
  const fixture = TestBed.createComponent(DfPagination);
  fixture.componentRef.setInput('aria-label', 'Result pages');
  fixture.componentRef.setInput('collectionSize', 50);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  await fixture.whenStable();
  return fixture;
};

describe('DfPagination', () => {
  beforeAll(async () => {
    loadTranslations({
      'df.pagination.ariaFirstLabel': 'Aller à la première page',
      'df.pagination.ariaPreviousLabel': 'Aller à la page précédente',
      'df.pagination.ariaNextLabel': 'Aller à la page suivante',
      'df.pagination.ariaLastLabel': 'Aller à la dernière page',
      'df.pagination.ariaPageLabel': 'Aller à la page {$PH} sur {$PH_1}',
      'df.pagination.ariaLiveLabel': 'La page actuelle est {$PH} sur {$PH_1}'
    });
    ({ DfPagination, provideDfPaginationConfig } = await import('./index'));
  });

  afterAll(() => {
    clearTranslations();
  });

  it('uses Angular i18n translations for its default accessible labels', async () => {
    const fixture = await createPagination({ boundaryLinks: true, page: 2 });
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

  it('emits pageChange and updates the selected page when the consumer updates the page input', async () => {
    const fixture = await createPagination();
    const pageChange = vi.fn((page: number) => fixture.componentRef.setInput('page', page));
    fixture.componentInstance.pageChange.subscribe(pageChange);
    const nextButton = fixture.nativeElement.querySelector('.df-pagination-next') as HTMLButtonElement;

    nextButton.click();
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(2);
    expect(fixture.nativeElement.querySelector('.df-pagination-link.df-active')?.textContent?.trim()).toBe('2');
    expect(fixture.nativeElement.querySelector('.df-pagination-announcer')?.textContent).toBe(
      'La page actuelle est 2 sur 5'
    );
  });

  describe.each([false, true])('select() with disabled=%s', (disabled) => {
    it.each([
      { requestedPage: 3, expectedPage: 3 },
      { requestedPage: 0, expectedPage: 1 },
      { requestedPage: 6, expectedPage: 5 }
    ])('selects page $expectedPage when passed $requestedPage', async ({ requestedPage, expectedPage }) => {
      const fixture = await createPagination({ page: 2, disabled });
      const pageChange = vi.fn((page: number) => fixture.componentRef.setInput('page', page));
      fixture.componentInstance.pageChange.subscribe(pageChange);

      fixture.componentInstance.select(requestedPage);
      await fixture.whenStable();

      expect(pageChange).toHaveBeenCalledExactlyOnceWith(expectedPage);
      expect(fixture.componentInstance.page()).toBe(expectedPage);
      expect(fixture.nativeElement.querySelector('.df-pagination-link.df-active')?.textContent?.trim()).toBe(
        String(expectedPage)
      );
      expect(fixture.componentInstance.disabled()).toBe(disabled);
    });

    it('does not emit pageChange when selecting the current page', async () => {
      const fixture = await createPagination({ page: 2, disabled });
      const pageChange = vi.fn();
      fixture.componentInstance.pageChange.subscribe(pageChange);

      fixture.componentInstance.select(2);
      await fixture.whenStable();

      expect(pageChange).not.toHaveBeenCalled();
      expect(fixture.componentInstance.page()).toBe(2);
    });
  });
});
