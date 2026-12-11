import { Service } from '@angular/core';
import { extract, partial_ratio } from 'fuzzball';

@Service()
export class DfSearchService {
  private searchCache: { term: string; items: string[] } = {
    term: '',
    items: []
  };
  private initialSet: string[] | undefined;

  search(items: Array<string>, term?: string): Array<string> {
    if (this.initialSet === items && this.searchCache.term === term) {
      return this.searchCache.items;
    } else {
      this.initialSet = items;
      term = term?.trim() || '';
      let searchResult = items;
      if (term && term !== '') {
        searchResult = extract(term, items, {
          scorer: partial_ratio,
          cutoff: 80
        }).map((result) => result[0] as string);
      }

      this.searchCache = {
        term,
        items: searchResult
      };
      return searchResult;
    }
  }
}
