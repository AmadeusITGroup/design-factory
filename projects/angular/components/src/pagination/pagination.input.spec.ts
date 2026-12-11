import { clearTranslations, loadTranslations } from '@angular/localize';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { DfPaginationInput as DfPaginationInputInstance } from './pagination.input';

let DfPaginationInput: typeof import('./pagination.input').DfPaginationInput;
let provideDfPaginationConfig: typeof import('./pagination.config').provideDfPaginationConfig;

const createPagination = async (
  inputs: Record<string, unknown> = {}
): Promise<ComponentFixture<DfPaginationInputInstance>> => {
  const fixture = TestBed.createComponent(DfPaginationInput);
  fixture.componentRef.setInput('aria-label', 'Result pages');
  fixture.componentRef.setInput('collectionSize', 50);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  await fixture.whenStable();
  return fixture;
};

const enterValue = async (fixture: ComponentFixture<DfPaginationInputInstance>, value: string) => {
  const input = fixture.nativeElement.querySelector('.df-pagination-input') as HTMLInputElement;
  input.value = value;
  input.dispatchEvent(new Event('input'));
  await fixture.whenStable();
  return input;
};

const bindPageChange = (fixture: ComponentFixture<DfPaginationInputInstance>) => {
  const pageChange = vi.fn((page: number) => fixture.componentRef.setInput('page', page));
  fixture.componentInstance.pageChange.subscribe(pageChange);
  return pageChange;
};

describe('DfPaginationInput', () => {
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
    ({ DfPaginationInput, provideDfPaginationConfig } = await import('./index'));
  });

  afterAll(() => {
    clearTranslations();
  });

  it('uses Angular i18n translations for its default labels', async () => {
    const fixture = await createPagination({ boundaryLinks: true, page: 2 });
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

  it('emits pageChange and updates the input and live announcement when a navigation button is clicked', async () => {
    const fixture = await createPagination();
    const pageChange = bindPageChange(fixture);
    const nextButton = fixture.nativeElement.querySelector('.df-pagination-next') as HTMLButtonElement;

    nextButton.click();
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(2);
    expect(fixture.nativeElement.querySelector('.df-pagination-input')).toHaveProperty('value', '2');
    expect(fixture.nativeElement.querySelector('.df-pagination-announcer')?.textContent).toBe(
      'La page actuelle est 2 sur 5'
    );
  });

  it('reactively disables controls for readonly without marking the pagination disabled', async () => {
    const fixture = await createPagination({ boundaryLinks: true, page: 3, readonly: true });
    const element = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('button'));
    const input = element.querySelector<HTMLInputElement>('.df-pagination-input')!;
    const pageChange = bindPageChange(fixture);

    expect(buttons).toHaveLength(4);
    expect(buttons.every((button) => button.disabled)).toBe(true);
    expect(input.readOnly).toBe(true);
    expect(input.disabled).toBe(false);
    expect(element.getAttribute('aria-disabled')).toBeNull();
    for (const button of buttons) {
      button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    await fixture.whenStable();
    expect(input.value).toBe('3');
    expect(pageChange).not.toHaveBeenCalled();

    fixture.componentRef.setInput('readonly', false);
    await fixture.whenStable();
    expect(buttons.every((button) => !button.disabled)).toBe(true);
    expect(input.readOnly).toBe(false);
    element.querySelector<HTMLButtonElement>('.df-pagination-next')!.click();
    await fixture.whenStable();
    expect(input.value).toBe('4');
    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    expect(buttons.every((button) => button.disabled)).toBe(true);
    expect(input.disabled).toBe(true);
    expect(element.getAttribute('aria-disabled')).toBe('true');
    for (const button of buttons) {
      button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    await fixture.whenStable();
    expect(input.value).toBe('4');
    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
  });

  it('commits a typed page and emits pageChange on blur', async () => {
    const fixture = await createPagination();
    const pageChange = bindPageChange(fixture);
    const input = await enterValue(fixture, '4');

    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(input.value).toBe('4');
  });

  it('commits a typed page and emits pageChange on Enter', async () => {
    const fixture = await createPagination();
    const pageChange = bindPageChange(fixture);
    const input = await enterValue(fixture, '3');

    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(3);
    expect(input.value).toBe('3');
  });

  it.each([
    { typedPage: '0', expectedPage: 1 },
    { typedPage: '99', expectedPage: 5 }
  ])('clamps $typedPage to page $expectedPage and emits the effective page', async ({ typedPage, expectedPage }) => {
    const fixture = await createPagination({ page: 2 });
    const pageChange = bindPageChange(fixture);
    const input = await enterValue(fixture, typedPage);

    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(expectedPage);
    expect(input.value).toBe(expectedPage.toString());
  });

  it.each([
    { value: 'wrong characters', commit: () => new Event('blur') },
    { value: '', commit: () => new KeyboardEvent('keyup', { key: 'Enter' }) }
  ])('restores the current page without emitting when "$value" is committed', async ({ value, commit }) => {
    const fixture = await createPagination({ page: 2 });
    const pageChange = bindPageChange(fixture);
    const input = await enterValue(fixture, value);

    input.dispatchEvent(commit());
    await fixture.whenStable();

    expect(pageChange).not.toHaveBeenCalled();
    expect(input.value).toBe('2');
  });
});
