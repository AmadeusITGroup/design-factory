import { writable } from '@amadeus-it-group/tansu';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PaginationProps, PaginationWidget } from './pagination';
import { createPagination, getPaginationDefaultConfig } from './pagination';

describe('Pagination', () => {
  let pagination: PaginationWidget;

  beforeEach(() => {
    pagination = createPagination();
  });

  it('exposes the default state and returns a copy of the default config', () => {
    const config = getPaginationDefaultConfig();

    expect(pagination.state$()).toMatchObject({
      page: 1,
      pageCount: 1,
      pages: [1],
      pagesLabel: ['Go to page 1 of 1'],
      ariaFirstLabel: 'Go to first page',
      ariaPreviousLabel: 'Go to previous page',
      ariaNextLabel: 'Go to next page',
      ariaLastLabel: 'Go to last page',
      ariaLiveLabelText: 'Current page is 1 of 1'
    });
    expect(pagination.state$().ariaPageLabel(2, 4)).toBe('Go to page 2 of 4');

    config.page = 3;
    expect(getPaginationDefaultConfig().page).toBe(1);
  });

  it('derives the page count and clamps the current page when pagination inputs change', () => {
    pagination.patch({ collectionSize: 95, pageSize: 10, page: 5 });

    expect(pagination.state$()).toMatchObject({
      page: 5,
      pageCount: 10,
      pages: [1, -2, 4, 5, 6, -1, 10]
    });

    pagination.patch({ collectionSize: 19 });
    expect(pagination.state$()).toMatchObject({ page: 2, pageCount: 2, pages: [1, 2] });

    pagination.patch({ collectionSize: 0 });
    expect(pagination.state$()).toMatchObject({ page: 1, pageCount: 1, pages: [1] });
  });

  it('navigates through the API and emits only effective API page changes', () => {
    const onPageChange = vi.fn();
    pagination = createPagination({
      config: {
        collectionSize: 95,
        page: 5,
        onPageChange
      }
    });

    pagination.api.previous();
    pagination.api.first();
    pagination.api.next();
    pagination.api.last();
    pagination.api.select(100);
    pagination.api.select(0);

    expect(onPageChange.mock.calls).toEqual([[4], [1], [2], [10], [1]]);
    expect(pagination.state$().page).toBe(1);

    pagination.patch({ page: 4 });
    expect(pagination.state$().page).toBe(4);
    expect(onPageChange).toHaveBeenCalledTimes(5);
  });

  it('shows boundary pages and ellipses around a restricted range', () => {
    pagination.patch({ collectionSize: 100, page: 5, maxSize: 5 });
    expect(pagination.state$().pages).toEqual([1, -2, 5, -1, 10]);

    pagination.patch({ page: 1 });
    expect(pagination.state$().pages).toEqual([1, 2, 3, -1, 10]);

    pagination.patch({ page: 10 });
    expect(pagination.state$().pages).toEqual([1, -2, 8, 9, 10]);
  });

  it('supports restricted ranges without ellipses or boundary page numbers', () => {
    pagination.patch({ collectionSize: 100, page: 5, maxSize: 5, ellipses: false });
    expect(pagination.state$().pages).toEqual([3, 4, 5, 6, 7]);

    pagination.patch({ ellipses: true });
    expect(pagination.state$().pages).toEqual([1, -2, 5, -1, 10]);

    pagination.patch({ maxSize: 0 });
    expect(pagination.state$().pages).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('reacts to configuration signal changes', () => {
    const config = writable<Partial<PaginationProps>>({
      collectionSize: 30,
      ariaPageLabel: (page, pageCount) => `Page ${page} sur ${pageCount}`,
      ariaLiveLabel: (page, pageCount) => `Page actuelle ${page} sur ${pageCount}`
    });
    pagination = createPagination({ config });

    expect(pagination.state$()).toMatchObject({
      pageCount: 3,
      pagesLabel: ['Page 1 sur 3', 'Page 2 sur 3', 'Page 3 sur 3'],
      ariaLiveLabelText: 'Page actuelle 1 sur 3'
    });

    config.set({
      collectionSize: 40,
      pageSize: 20,
      page: 2,
      ariaPageLabel: (page, pageCount) => `${page}/${pageCount}`,
      ariaLiveLabel: (page, pageCount) => `Current ${page}/${pageCount}`
    });

    expect(pagination.state$()).toMatchObject({
      page: 2,
      pageCount: 2,
      pagesLabel: ['1/2', '2/2'],
      ariaLiveLabelText: 'Current 2/2'
    });
  });
});
